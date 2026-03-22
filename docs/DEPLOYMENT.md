# Facialysis Deployment

## Target Hosting

- Current production hosting target: Hostinger (LiteSpeed/PHP)
- `vercel.json` is intentionally kept for optional future Vercel migration/testing

---

## Required Files in Production

Upload these to your web root (for example `public_html`):

- `index.html`
- `assets/`
- `favicon.svg`
- `.htaccess`
- `analysis/` (entire folder, including `assets/`, `api/`, `logs/.htaccess`)

Do not upload developer artifacts or local environment files.

---

## Build Analysis App

The analysis frontend source lives in `analysis-app/` and builds into `analysis/`.

```bash
cd analysis-app
npm install
npm run build
```

After build, deploy the updated `analysis/index.html` and `analysis/assets/*` together with `analysis/api/*`.

---

## Environment Configuration

Set these values in Hostinger environment settings (preferred) or server runtime:

- `GOOGLE_GEMINI_API_KEY`
- `SMTP_HOST`
- `SMTP_USERNAME`
- `SMTP_PASSWORD`
- `SMTP_PORT`
- `SMTP_FROM_EMAIL`
- `SMTP_FROM_NAME`
- `STATS_DASHBOARD_PASSWORD`

Local/dev fallback can use root `.env`.

---

## File Permissions

Recommended permissions:

- PHP files in `analysis/api/`: `644`
- Folders (`analysis/`, `analysis/api/`, `analysis/assets/`): `755`
- `analysis/logs/`: `755`

---

## SSL and Routing

- Enable SSL and force HTTPS in Hostinger
- Root `.htaccess` handles compression/cache/security headers and SPA routing
- `analysis/.htaccess` handles routing under `/analysis`

---

## Stripe Configuration

Ensure Stripe success and cancel URLs match production routes:

- Success: `https://facialysis.com/analysis?success=true`
- Cancel: `https://facialysis.com/analysis`

---

## Validation Checklist

1. Landing page loads at `https://facialysis.com`
2. Analysis flow loads at `https://facialysis.com/analysis`
3. Photo upload and face detection work
4. Stripe redirect works
5. Success flow generates and downloads PDF
6. Email sends via SMTP
7. Purchase logs append to `analysis/logs/purchases.log`
8. Stats dashboard works at `/analysis/api/view-stats.php`

---

## Troubleshooting

### API key not configured

- Confirm `GOOGLE_GEMINI_API_KEY` is set in hosting environment

### Email send fails

- Verify SMTP credentials and port
- Check `analysis/api/email_errors.log`

### Stats dashboard fails

- Confirm `STATS_DASHBOARD_PASSWORD` is set

### 404/route issues

- Confirm `.htaccess` exists in root and `analysis/.htaccess` exists
- Verify `mod_rewrite` support in hosting
