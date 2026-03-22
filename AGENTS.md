# AGENTS.md
Practical guidance for coding agents in this repo.

## Rule precedence
- Follow this file unless higher-priority local rules exist.
- Higher-priority files (if present): `.cursorrules`, `.cursor/rules/*`, `.github/copilot-instructions.md`.
- Current status: all three are not present in this repository.

## Architecture snapshot
- `landing/`: marketing frontend source (React + TypeScript + Vite).
- `analysis-app/`: analysis funnel source (React + Vite, JS/JSX).
- `analysis/`: deployed funnel output (`index.html`, `assets/*`) plus PHP backend.
- `analysis/api/`: active PHP endpoints (email, purchase logging, stats, AI insights).
- `payments-api/`: FastAPI backend for Stripe + Supabase persistence.
- `docs/`: architecture/deployment documentation.

## Source of truth
- Edit source code, not generated bundles.
- Funnel UI changes: edit `analysis-app/src/*`, then rebuild to `analysis/`.
- Do not hand-edit `analysis/assets/*`.
- Marketing changes: edit `landing/*` and rebuild.

## Required toolchain
- Node.js + npm
- PHP 8+
- Python 3.11+
- Stripe CLI (for webhook forwarding tests)

## Install commands
Run from repo root unless noted.
```bash
cd landing && npm install
cd ../analysis-app && npm install
cd ../payments-api
py -3.11 -m venv .venv
.venv\Scripts\activate
python -m pip install --upgrade pip
pip install -r requirements.txt
copy .env.example .env
```
No Composer install is required for current PHP code.

## Run commands
```bash
cd landing && npm run dev
cd analysis-app && npm run dev
cd payments-api && uvicorn app.main:app --reload --host 0.0.0.0 --port 8001
php -S localhost:8000 -t .
```

## Build / lint / test matrix
- `landing/`: `npm run build`, `npm run preview`; lint/tests not configured.
- `analysis-app/`: `npm run build`, `npm run preview`; lint/tests not configured.
- `payments-api/`: runtime via `uvicorn`; syntax check via `python -m compileall app`; lint/tests not configured.

## Single-test / targeted checks
Single PHP syntax checks:
```bash
php -l analysis/api/send-pdf-email.php
php -l analysis/api/generate-insights.php
php -l analysis/api/log-purchase.php
php -l analysis/api/view-stats.php
```
Single frontend build check:
```bash
cd analysis-app && npm run build
```
Single payments-api syntax check:
```bash
cd payments-api && python -m compileall app
```
Single endpoint smoke checks:
```bash
curl http://localhost:8001/health
curl http://localhost:8001/stripe/config
curl -X POST http://localhost:8001/stripe/create-checkout-session \
  -H "Content-Type: application/json" \
  -d '{"plan":"4w","email":"test@example.com"}'
```
Stripe webhook forwarding test:
```bash
stripe listen --forward-to localhost:8001/stripe/webhook
```
If Stripe CLI is missing on Windows:
```powershell
irm get.scoop.sh | iex
scoop bucket add stripe https://github.com/stripe/scoop-stripe-cli.git
scoop install stripe
```

## Code style guidelines

### General
- Keep changes minimal and scoped.
- Preserve behavior unless task explicitly changes behavior.
- Avoid broad refactors during feature work.

### Frontend (React)
- Imports: external first, then internal relative imports.
- One import per line; avoid wildcard imports.
- `landing/`: TypeScript, 2-space indentation, semicolons, single quotes.
- `analysis-app/`: JavaScript, existing 4-space indentation, semicolons, single quotes.
- Naming: components/files PascalCase, functions/variables/hooks camelCase.
- Keep localStorage keys backward compatible: `currentStep`, `quizAnswers`, `userEmail`, `uploadedImage`, `hasPurchased`.

### PHP (`analysis/api/*`)
- Validate method and required fields early.
- Return JSON with explicit HTTP status codes.
- Use explicit input checks (`FILTER_VALIDATE_EMAIL`, required keys).
- Read env/secrets through `analysis/api/env.php`.
- Log server failures with `error_log`; do not leak sensitive internals.

### FastAPI (`payments-api/*`)
- Keep routes thin; move persistence logic to service modules.
- Use explicit request models and type hints.
- Raise `HTTPException` with meaningful status/detail.
- Add concise logging for key state transitions and failures.
- Keep webhook processing idempotent.

### Error handling
- Wrap external calls (Stripe, Supabase, network) with `try/except`.
- Fail fast on missing required env vars.
- Do not silently swallow critical exceptions.

## Environment and secrets
- Never commit real secrets.
- Root `.env` is used for PHP/local site settings.
- `payments-api` uses its own env loader; ensure required Stripe/Supabase vars are available.
- Key vars: `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_1W_INTRO`, `STRIPE_PRICE_4W_INTRO`, `STRIPE_PRICE_12W_INTRO`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `FRONTEND_SUCCESS_URL`, `FRONTEND_CANCEL_URL`, `FRONTEND_BILLING_RETURN_URL`.

## Deployment notes
- Production target is Hostinger/LiteSpeed + PHP.
- `analysis/` is deployed output; rebuild from `analysis-app` before deploy.
- `vercel.json` is optional/future path, not the current primary backend path.

## Session handoff (2026-03-22)
Done in `payments-api`:
- Added `app/services/supabase_client.py` (fail-fast Supabase client helper).
- Added `app/services/payment_persistence.py` with customer/subscription/webhook persistence helpers.
- Updated `app/routes/stripe.py`:
  - plan validation + mapping for `1w`, `4w`, `12w`
  - Stripe customer reuse/create by email with Supabase mirror
  - webhook support for `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`
  - idempotent dedupe via `webhook_events`, then mark `processed=true`

Intentionally not done yet:
- Upsells (`POST /stripe/charge-upsell`)
- Subscription status endpoint business logic
- Frontend wiring from `analysis-app` to FastAPI checkout
- Intro-to-main switching and portal enhancements

Quick resume:
1. Start `payments-api` on port 8001.
2. Start Stripe listener forwarding to `/stripe/webhook`.
3. Create checkout session for `plan=4w`.
4. Verify writes in `customers`, `subscriptions`, and `webhook_events`.

## Session handoff update (2026-03-22, later)
Validated end-to-end payment baseline in local/dev:
- `POST /stripe/create-checkout-session` returns a valid Checkout URL/session.
- Stripe Checkout flow completes successfully.
- Stripe webhook forwarding to FastAPI works.
- FastAPI webhook handler processes events successfully.
- Supabase persistence works for customers, subscriptions, and webhook events.
- Subscription row creation confirmed in database.
- Customer and webhook event data confirmed visible in database.

Important env note for current `payments-api` dependency versions:
- With `supabase==2.15.1`, Supabase keys must be JWT-format keys.
- If `sb_secret_*` / `sb_publishable_*` keys are used, client init may fail with `Invalid API key`.
- Use `SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY` values that are valid JWT keys for this stack.

Current stop point:
- Core checkout + webhook + persistence pipeline is working.
- Remaining planned work is unchanged:
  - Upsells (`POST /stripe/charge-upsell`)
  - Subscription status endpoint business logic
  - Frontend wiring from `analysis-app` to FastAPI checkout
  - Intro-to-main switching and portal enhancements
