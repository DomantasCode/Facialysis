# Facialysis Architecture

## System Overview

Facialysis is split into two web surfaces:

1. `https://facialysis.com` (landing page)
2. `https://facialysis.com/analysis` (quiz + scan + paywall + post-purchase flow)

Both are static frontend apps, but the `/analysis` app also calls PHP endpoints for email delivery and purchase logging.

---

## Code Layout

```
facialysis/
├── index.html                  # Deployed landing page entry (built)
├── assets/                     # Deployed landing bundle(s)
├── analysis/                   # Deployed analysis app + backend
│   ├── index.html              # Built analysis entry (output)
│   ├── assets/                 # Built analysis JS/CSS bundles
│   ├── api/
│   │   ├── generate-insights.php
│   │   ├── send-pdf-email.php
│   │   ├── log-purchase.php
│   │   ├── view-stats.php
│   │   └── PHPMailer/
│   └── logs/
├── analysis-app/               # Analysis source (React + Vite)
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   └── pdf/pdfGenerator.js
│   ├── index.html
│   └── vite.config.js
├── landing/                    # Landing source (React + TS + Vite)
└── docs/
```

---

## Frontend Stack

### Landing (`/`)

- Source stack: React + TypeScript + Vite (`landing/`)
- Build output is copied to root as `index.html` + `assets/*`
- Tailwind loaded via CDN

### Analysis (`/analysis`)

- Source stack: React 18 + Vite (`analysis-app/`)
- Build output: generated into `analysis/index.html` + `analysis/assets/*`
- Tailwind utility classes via CDN runtime script
- face-api.js for face detection
- pdfmake for report generation
- State persisted with `localStorage`

---

## Backend/API Stack (`analysis/api`)

- PHP 8.x
- PHPMailer SMTP transport
- Flat-file purchase log at `analysis/logs/purchases.log`
- Password-protected stats dashboard (`view-stats.php`)

---

## External Integrations

- Stripe Payment Links (redirect-based checkout)
- Google Gemini API (insights endpoint)
- Google Analytics (GA4)
- Meta Pixel
- Klaviyo onsite tracking

---

## Environment Variables

Set these in hosting environment or `.env` (for local/dev fallback):

- `GOOGLE_GEMINI_API_KEY`
- `SMTP_HOST`
- `SMTP_USERNAME`
- `SMTP_PASSWORD`
- `SMTP_PORT`
- `SMTP_FROM_EMAIL`
- `SMTP_FROM_NAME`
- `STATS_DASHBOARD_PASSWORD`

Optional public config values:

- `GOOGLE_ANALYTICS_ID`
- `FACEBOOK_PIXEL_ID`
- `KLAVIYO_COMPANY_ID`

---

## Runtime Flow Summary

1. User lands on `/`
2. CTA goes to `/analysis`
3. Quiz + photo upload + face validation
4. Scan animation and email capture
5. Paywall redirects to Stripe
6. On `?success=true`, report is generated/downloaded and email send is attempted
7. Purchase metadata is logged server-side
