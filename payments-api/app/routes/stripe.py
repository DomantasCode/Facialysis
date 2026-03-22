import logging
from typing import Any

import stripe
from fastapi import APIRouter, Header, HTTPException, Request
from pydantic import BaseModel

from app.config import get_settings
from app.services.payment_persistence import (
    attach_stripe_customer_id,
    get_or_create_customer_by_email,
    mark_webhook_event_processed,
    record_webhook_event,
    upsert_subscription_from_stripe,
)

logger = logging.getLogger(__name__)

router = APIRouter()
settings = get_settings()
stripe.api_key = settings.stripe_secret_key


class CreateCheckoutSessionRequest(BaseModel):
    plan: str
    email: str
    user_id: str | None = None


class CreatePortalSessionRequest(BaseModel):
    customer_id: str


def get_intro_price_id(plan: str) -> str:
    plan_to_price = {
        '1w': settings.stripe_price_1w_intro,
        '4w': settings.stripe_price_4w_intro,
        '12w': settings.stripe_price_12w_intro,
    }
    price_id = plan_to_price.get(plan, '')
    if not price_id:
        raise HTTPException(status_code=400, detail=f'Invalid or unconfigured plan: {plan}')
    return price_id


def _extract_price_id_from_subscription(subscription: dict[str, Any]) -> str | None:
    items = (subscription.get('items') or {}).get('data') or []
    if not items:
        return None

    first_item = items[0] or {}
    price = first_item.get('price') or {}
    return price.get('id')


def _get_customer_email_from_stripe(stripe_customer_id: str) -> str:
    customer = stripe.Customer.retrieve(stripe_customer_id)
    email = customer.get('email')
    if not email:
        raise ValueError(f'Missing email for Stripe customer: {stripe_customer_id}')
    return email


def _append_session_id(success_url: str) -> str:
    separator = '&' if '?' in success_url else '?'
    return f'{success_url}{separator}session_id={{CHECKOUT_SESSION_ID}}'


def _extract_customer_id(value: Any) -> str | None:
    if isinstance(value, str) and value:
        return value

    if isinstance(value, dict):
        nested_id = value.get('id')
        if isinstance(nested_id, str) and nested_id:
            return nested_id

    return None


def _resolve_checkout_customer_id(email: str) -> str:
    customer_row = get_or_create_customer_by_email(email)
    existing_stripe_customer_id = customer_row.get('stripe_customer_id')

    if existing_stripe_customer_id:
        logger.info('Using persisted Stripe customer for email=%s stripe_customer_id=%s', email, existing_stripe_customer_id)
        return existing_stripe_customer_id

    stripe_customer_list = stripe.Customer.list(email=email, limit=1)
    if stripe_customer_list.data:
        stripe_customer_id = stripe_customer_list.data[0].id
        logger.info('Reusing Stripe customer by email=%s stripe_customer_id=%s', email, stripe_customer_id)
        attach_stripe_customer_id(email, stripe_customer_id)
        return stripe_customer_id

    created_customer = stripe.Customer.create(email=email)
    logger.info('Created Stripe customer email=%s stripe_customer_id=%s', email, created_customer.id)
    attach_stripe_customer_id(email, created_customer.id)
    return created_customer.id


def _handle_checkout_session_completed(session: dict[str, Any]) -> None:
    stripe_customer_id = _extract_customer_id(session.get('customer'))

    customer_details = session.get('customer_details') or {}
    customer_email = customer_details.get('email') or session.get('customer_email')

    if not customer_email and stripe_customer_id:
        customer_email = _get_customer_email_from_stripe(stripe_customer_id)

    if not customer_email:
        raise ValueError('Unable to resolve customer email from checkout.session.completed')

    if stripe_customer_id:
        attach_stripe_customer_id(customer_email, stripe_customer_id)
    else:
        get_or_create_customer_by_email(customer_email)

    stripe_subscription_id = session.get('subscription')
    if not stripe_subscription_id:
        logger.info('checkout.session.completed without subscription id session_id=%s', session.get('id'))
        return

    subscription = stripe.Subscription.retrieve(stripe_subscription_id)
    resolved_subscription_id_value = subscription.get('id')
    if not isinstance(resolved_subscription_id_value, str) or not resolved_subscription_id_value:
        raise ValueError('Stripe subscription payload missing id for checkout.session.completed')
    resolved_subscription_id = resolved_subscription_id_value

    resolved_customer_id = stripe_customer_id or _extract_customer_id(subscription.get('customer'))
    if resolved_customer_id:
        attach_stripe_customer_id(customer_email, resolved_customer_id)

    upsert_subscription_from_stripe(
        customer_email=customer_email,
        stripe_customer_id=resolved_customer_id,
        stripe_subscription_id=resolved_subscription_id,
        stripe_price_id=_extract_price_id_from_subscription(subscription),
        status=subscription.get('status'),
        current_period_end=subscription.get('current_period_end'),
        cancel_at_period_end=subscription.get('cancel_at_period_end'),
    )


def _handle_subscription_event(subscription: dict[str, Any]) -> None:
    stripe_customer_id = _extract_customer_id(subscription.get('customer'))
    if not stripe_customer_id:
        raise ValueError('Missing Stripe customer id on subscription webhook event')

    customer_email = _get_customer_email_from_stripe(stripe_customer_id)
    attach_stripe_customer_id(customer_email, stripe_customer_id)

    resolved_subscription_id_value = subscription.get('id')
    if not isinstance(resolved_subscription_id_value, str) or not resolved_subscription_id_value:
        raise ValueError('Stripe subscription payload missing id for subscription webhook event')
    resolved_subscription_id = resolved_subscription_id_value

    upsert_subscription_from_stripe(
        customer_email=customer_email,
        stripe_customer_id=stripe_customer_id,
        stripe_subscription_id=resolved_subscription_id,
        stripe_price_id=_extract_price_id_from_subscription(subscription),
        status=subscription.get('status'),
        current_period_end=subscription.get('current_period_end'),
        cancel_at_period_end=subscription.get('cancel_at_period_end'),
    )


@router.get('/config')
def get_public_config() -> dict[str, str]:
    if not settings.stripe_publishable_key:
        raise HTTPException(status_code=500, detail='Missing STRIPE_PUBLISHABLE_KEY')
    return {'publishableKey': settings.stripe_publishable_key}


@router.post('/create-checkout-session')
def create_checkout_session(payload: CreateCheckoutSessionRequest) -> dict[str, str]:
    if not settings.stripe_secret_key:
        raise HTTPException(status_code=500, detail='Missing STRIPE_SECRET_KEY')

    price_id = get_intro_price_id(payload.plan)
    customer_email = payload.email.strip().lower()

    try:
        stripe_customer_id = _resolve_checkout_customer_id(customer_email)

        session = stripe.checkout.Session.create(
            mode='subscription',
            customer=stripe_customer_id,
            line_items=[{'price': price_id, 'quantity': 1}],
            success_url=_append_session_id(settings.frontend_success_url),
            cancel_url=settings.frontend_cancel_url,
            metadata={
                'plan': payload.plan,
                'user_id': payload.user_id or '',
                'email': customer_email,
            },
            allow_promotion_codes=True,
        )
    except Exception as exc:
        logger.exception('Stripe error while creating checkout session email=%s plan=%s', customer_email, payload.plan)
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    if not session.url:
        raise HTTPException(status_code=500, detail='Stripe checkout session did not include a URL')

    if not session.id:
        raise HTTPException(status_code=500, detail='Stripe checkout session did not include an id')

    logger.info('Created checkout session id=%s plan=%s email=%s', session.id, payload.plan, customer_email)
    return {'sessionId': session.id, 'url': session.url}


@router.post('/create-portal-session')
def create_portal_session(payload: CreatePortalSessionRequest) -> dict[str, str]:
    if not settings.stripe_secret_key:
        raise HTTPException(status_code=500, detail='Missing STRIPE_SECRET_KEY')

    try:
        portal = stripe.billing_portal.Session.create(
            customer=payload.customer_id,
            return_url=settings.frontend_billing_return_url,
        )
    except Exception as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc

    return {'url': portal.url}


@router.post('/webhook')
async def stripe_webhook(
    request: Request,
    stripe_signature: str | None = Header(default=None, alias='Stripe-Signature'),
) -> dict[str, bool]:
    if not settings.stripe_webhook_secret:
        raise HTTPException(status_code=500, detail='Missing STRIPE_WEBHOOK_SECRET')

    if not stripe_signature:
        raise HTTPException(status_code=400, detail='Missing Stripe-Signature header')

    payload = await request.body()

    try:
        event = stripe.Webhook.construct_event(payload, stripe_signature, settings.stripe_webhook_secret)
    except Exception as exc:
        raise HTTPException(status_code=400, detail='Invalid Stripe webhook payload or signature') from exc

    stripe_event_id = event.get('id')
    event_type = event.get('type', '')

    if not stripe_event_id:
        raise HTTPException(status_code=400, detail='Missing Stripe event id')

    is_new_event = record_webhook_event(stripe_event_id=stripe_event_id, event_type=event_type)
    if not is_new_event:
        return {'received': True}

    try:
        event_object = (event.get('data') or {}).get('object') or {}

        if event_type == 'checkout.session.completed':
            _handle_checkout_session_completed(event_object)
        elif event_type in ('customer.subscription.updated', 'customer.subscription.deleted'):
            _handle_subscription_event(event_object)
        else:
            logger.info('Ignoring unsupported webhook event type=%s id=%s', event_type, stripe_event_id)

        mark_webhook_event_processed(stripe_event_id)
    except Exception as exc:
        logger.exception('Failed processing webhook event id=%s type=%s', stripe_event_id, event_type)
        raise HTTPException(status_code=500, detail='Failed to process webhook event') from exc

    return {'received': True}


@router.post('/charge-upsell')
def charge_upsell() -> dict[str, str]:
    raise HTTPException(status_code=501, detail='Upsell charging endpoint not implemented yet')


@router.get('/subscription-status/{customer_id}')
def get_subscription_status(customer_id: str) -> dict[str, str]:
    raise HTTPException(status_code=501, detail=f'Subscription status endpoint not implemented for customer {customer_id}')
