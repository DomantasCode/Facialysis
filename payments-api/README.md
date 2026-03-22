# Payments API (FastAPI)

This service is the new backend for Stripe subscriptions and upsells.

## 1) Create virtual environment (Windows)

```bash
py -3.11 -m venv .venv
.venv\Scripts\activate
python -m pip install --upgrade pip
pip install -r requirements.txt
```

## 2) Add environment variables

```bash
copy .env.example .env
```

Then edit `.env` and fill in real Stripe and Supabase values.

## 3) Run development server

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8001
```

Health check:

`http://localhost:8001/health`

## 4) Stripe webhook (local testing)

Install Stripe CLI, then run:

```bash
stripe listen --forward-to localhost:8001/stripe/webhook
```

Copy the webhook signing secret from Stripe CLI output into:

`STRIPE_WEBHOOK_SECRET`

## 5) Next implementation steps

- Wire Supabase writes in `app/routes/stripe.py` webhook handler.
- Implement `POST /stripe/charge-upsell` for one-click upsells.
- Implement `GET /stripe/subscription-status/{customer_id}`.
- Connect `analysis-app` checkout UI to `POST /stripe/create-checkout-session`.

## 6) Manual smoke tests

```bash
curl http://localhost:8001/health
```

```bash
curl http://localhost:8001/stripe/config
```

```bash
curl -X POST http://localhost:8001/stripe/create-checkout-session \
  -H "Content-Type: application/json" \
  -d '{"plan":"4w","email":"test@example.com"}'
```
