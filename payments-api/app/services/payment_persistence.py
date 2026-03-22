import logging
from datetime import datetime, timezone
from typing import Any

from app.services.supabase_client import get_supabase_client

logger = logging.getLogger(__name__)


def _normalize_email(email: str) -> str:
    return email.strip().lower()


def _to_iso_datetime(epoch_seconds: int | None) -> str | None:
    if epoch_seconds is None:
        return None
    return datetime.fromtimestamp(epoch_seconds, tz=timezone.utc).isoformat()


def _is_duplicate_error(error: Exception) -> bool:
    message = str(error).lower()
    return 'duplicate key' in message or '23505' in message


def get_or_create_customer_by_email(email: str, stripe_customer_id: str | None = None) -> dict[str, Any]:
    supabase = get_supabase_client()
    normalized_email = _normalize_email(email)

    existing_response = (
        supabase.table('customers')
        .select('*')
        .eq('email', normalized_email)
        .limit(1)
        .execute()
    )
    existing_rows = existing_response.data or []

    if existing_rows:
        customer = existing_rows[0]
        logger.info('Found existing customer row email=%s', normalized_email)

        if stripe_customer_id and customer.get('stripe_customer_id') != stripe_customer_id:
            customer = attach_stripe_customer_id(normalized_email, stripe_customer_id)

        return customer

    payload: dict[str, Any] = {'email': normalized_email}
    if stripe_customer_id:
        payload['stripe_customer_id'] = stripe_customer_id

    logger.info('Creating customer row email=%s', normalized_email)
    supabase.table('customers').insert(payload).execute()

    created_response = (
        supabase.table('customers')
        .select('*')
        .eq('email', normalized_email)
        .limit(1)
        .execute()
    )
    created_rows = created_response.data or []

    if not created_rows:
        raise RuntimeError(f'Failed to create customer row for email={normalized_email}')

    return created_rows[0]


def attach_stripe_customer_id(email: str, stripe_customer_id: str) -> dict[str, Any]:
    supabase = get_supabase_client()
    normalized_email = _normalize_email(email)

    logger.info('Attaching stripe_customer_id to customer email=%s stripe_customer_id=%s', normalized_email, stripe_customer_id)
    supabase.table('customers').upsert(
        {
            'email': normalized_email,
            'stripe_customer_id': stripe_customer_id,
        },
        on_conflict='email',
    ).execute()

    customer_response = (
        supabase.table('customers')
        .select('*')
        .eq('email', normalized_email)
        .limit(1)
        .execute()
    )
    customer_rows = customer_response.data or []

    if not customer_rows:
        raise RuntimeError(f'Failed to attach stripe_customer_id for email={normalized_email}')

    return customer_rows[0]


def upsert_subscription_from_stripe(
    customer_email: str,
    stripe_customer_id: str | None,
    stripe_subscription_id: str,
    stripe_price_id: str | None,
    status: str | None,
    current_period_end: int | None,
    cancel_at_period_end: bool | None,
) -> dict[str, Any]:
    if not stripe_subscription_id:
        raise ValueError('stripe_subscription_id is required')

    customer = get_or_create_customer_by_email(customer_email, stripe_customer_id)

    payload = {
        'customer_id': customer.get('id'),
        'stripe_subscription_id': stripe_subscription_id,
        'stripe_price_id': stripe_price_id,
        'status': status,
        'current_period_end': _to_iso_datetime(current_period_end),
        'cancel_at_period_end': bool(cancel_at_period_end),
    }

    logger.info(
        'Upserting subscription stripe_subscription_id=%s status=%s customer_email=%s',
        stripe_subscription_id,
        status,
        customer_email,
    )

    supabase = get_supabase_client()
    supabase.table('subscriptions').upsert(payload, on_conflict='stripe_subscription_id').execute()

    subscription_response = (
        supabase.table('subscriptions')
        .select('*')
        .eq('stripe_subscription_id', stripe_subscription_id)
        .limit(1)
        .execute()
    )
    subscription_rows = subscription_response.data or []

    if not subscription_rows:
        raise RuntimeError(f'Failed to upsert subscription stripe_subscription_id={stripe_subscription_id}')

    return subscription_rows[0]


def record_webhook_event(stripe_event_id: str, event_type: str) -> bool:
    supabase = get_supabase_client()

    try:
        supabase.table('webhook_events').insert(
            {
                'stripe_event_id': stripe_event_id,
                'event_type': event_type,
                'processed': False,
            }
        ).execute()
        logger.info('Recorded webhook event stripe_event_id=%s type=%s', stripe_event_id, event_type)
        return True
    except Exception as exc:
        if _is_duplicate_error(exc):
            logger.info('Webhook event already recorded stripe_event_id=%s type=%s', stripe_event_id, event_type)
            return False
        logger.exception('Failed recording webhook event stripe_event_id=%s type=%s', stripe_event_id, event_type)
        raise


def mark_webhook_event_processed(stripe_event_id: str) -> None:
    supabase = get_supabase_client()
    supabase.table('webhook_events').update({'processed': True}).eq('stripe_event_id', stripe_event_id).execute()
    logger.info('Marked webhook event as processed stripe_event_id=%s', stripe_event_id)
