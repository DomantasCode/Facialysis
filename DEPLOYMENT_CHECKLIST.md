# Deployment Checklist - SilentTraits

## Files Modified/Created

### ✅ Files Updated:
- **index.html** - Added Google Analytics, purchase tracking, server logging
- **api/send-pdf-email.php** - Added BCC for admin notifications

### ✅ Files Created:
- **api/log-purchase.php** - Server-side purchase logging
- **api/view-stats.php** - Password-protected stats dashboard
- **ANALYTICS_CONFIGURATION.md** - Configuration guide

---

## Before Uploading - Required Changes

### 1. Google Analytics (index.html)

**Lines 28 and 33** - Replace `G-XXXXXXXXXX` with your actual Measurement ID:

```html
<!-- Line 28 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-YOUR_ID_HERE"></script>

<!-- Line 33 -->
gtag('config', 'G-YOUR_ID_HERE');
```

**Get your ID:** https://analytics.google.com → Create property → Copy Measurement ID

---

### 2. Email Notifications (api/send-pdf-email.php)

**Line 52** - Replace with YOUR email address:

```php
$headers .= "Bcc: YOUR_ACTUAL_EMAIL@gmail.com\r\n";
```

This sends you a copy of every purchase email.

---

### 3. Server Logs Password (api/view-stats.php)

**Line 3** - Set a strong password:

```php
$correct_password = 'YourSecurePassword123!';
```

You'll use this to login at: https://facialysis.com/api/view-stats.php

---

### 4. Stripe Payment Link (CRITICAL!)

**In Stripe Dashboard:**

1. Go to: https://dashboard.stripe.com/test/payment-links
2. Find your payment link
3. Click **Edit**
4. Scroll to **"After payment"**
5. Change redirect URL from:
   - ❌ `http://localhost:8000/?success=true`
   - ✅ `https://facialysis.com/?success=true`
6. Click **Save**

**This fixes the 501 POST error!**

---

## Upload to Hostinger

### Files to Upload:

```
public_html/
├── index.html                  ← Main file
└── api/
    ├── send-pdf-email.php     ← Email delivery
    ├── log-purchase.php       ← Purchase logging
    └── view-stats.php         ← Stats dashboard
```

### Create Logs Directory:

1. In Hostinger File Manager
2. Navigate to `/public_html/`
3. Click **"New Folder"**
4. Name: `logs`
5. Right-click → **Permissions** → `755`

---

## Testing After Upload

### Test 1: Complete Purchase Flow

1. Visit: https://facialysis.com
2. Upload photo
3. Complete quiz (all 7 questions)
4. Enter email
5. Pay with Stripe test card:
   - Card: `4242 4242 4242 4242`
   - Expiry: `12/25`
   - CVC: `123`
   - ZIP: `12345`
6. Wait on success page

**Expected Results:**
- ✅ PDF auto-downloads
- ✅ Email arrives in customer's inbox
- ✅ BCC copy arrives in YOUR inbox
- ✅ No console errors

---

### Test 2: Google Analytics

1. Visit: https://analytics.google.com
2. Go to: **Reports** → **Real-time** → **Events**
3. Complete a test purchase
4. Should see `purchase` event appear within seconds!

**What you'll see:**
```
Event name: purchase
Value: 19.00
Currency: USD
Item: SilentTraits Analysis Report
```

---

### Test 3: Email Notification

**Check YOUR email inbox (the one you set in line 52):**

You should receive:
- ✅ BCC copy of customer's email
- ✅ PDF attachment
- ✅ Subject: "Your SilentTraits Analysis Report - [Archetype]"
- ✅ From: SilentTraits <info@facialysis.com>

---

### Test 4: Server Logs

1. Visit: https://facialysis.com/api/view-stats.php
2. Login with your password (set in line 3)
3. Should see dashboard with purchase data!

**Expected Dashboard:**
```
╔═══════════════════════════════╗
║ Total Sales: 1                ║
║ Total Revenue: $19.00         ║
║ Last 24 Hours: 1 sales        ║
╚═══════════════════════════════╝

Recent Purchases:
Date & Time | Email | Archetype | Price
2024-12-06 15:23 | test@email.com | The Guardian | $19.00
```

---

## Troubleshooting

### Issue: 501 POST Error

**Cause:** Stripe redirecting to localhost instead of facialysis.com

**Fix:** Update Stripe Payment Link redirect URL (see step 4 above)

---

### Issue: Email Not Arriving

**Check:**
1. Spam/junk folder
2. Email address in line 52 is correct
3. Hostinger email is configured
4. Visit: https://facialysis.com/api/test-endpoint.php to test PHP

---

### Issue: Server Logs Not Working

**Check:**
1. `/public_html/logs/` folder exists
2. Folder permissions are `755`
3. Browser console for errors (F12)
4. After first purchase, check if `/public_html/logs/purchases.log` file was created

---

### Issue: Google Analytics Not Tracking

**Check:**
1. Measurement ID is correct (lines 28 & 33)
2. No ad blockers enabled during test
3. Wait 24 hours (real-time should be instant though)
4. Check: Analytics → Admin → Data Streams → Web stream details

---

## Production Checklist

Before going live with real payments:

- [ ] Google Analytics ID replaced (lines 28 & 33)
- [ ] Your email set in send-pdf-email.php (line 52)
- [ ] Password set in view-stats.php (line 3)
- [ ] Stripe redirect URL updated to facialysis.com
- [ ] All files uploaded to Hostinger
- [ ] `/logs/` folder created with 755 permissions
- [ ] Test purchase completed successfully
- [ ] PDF downloads correctly
- [ ] Email arrives in customer's inbox
- [ ] BCC notification arrives in your inbox
- [ ] Google Analytics shows purchase event
- [ ] Server logs dashboard accessible
- [ ] No console errors (F12)
- [ ] Mobile test completed
- [ ] Switch Stripe to Live Mode
- [ ] Test with real $19 payment (refund yourself)

---

## What Each Tracking Method Shows

### Google Analytics Dashboard:
- Total purchases (daily/weekly/monthly)
- Revenue trends
- Conversion rate (visitors → buyers)
- Traffic sources (where buyers came from)
- Demographics (age, location, device)
- Real-time purchases

### Email Notifications:
- Instant phone alerts
- Customer email addresses
- Purchase timestamps
- Archetype purchased
- PDF copy

### Server Logs Dashboard:
- Total sales count
- Total revenue
- Last 24 hours count
- All purchase details (email, archetype, IP, timestamp)
- Detailed purchase history

---

## Files Reference

**Configuration needed:**
- `index.html` (lines 28, 33) - Google Analytics ID
- `api/send-pdf-email.php` (line 52) - Your email
- `api/view-stats.php` (line 3) - Dashboard password

**No changes needed:**
- `api/log-purchase.php` - Works automatically
- `api/test-endpoint.php` - Testing only

**Documentation:**
- `ANALYTICS_CONFIGURATION.md` - Detailed setup guide
- `ANALYTICS_SETUP.md` - Feature comparison
- `HOSTINGER_UPLOAD_GUIDE.md` - Upload instructions
- `DEPLOYMENT_CHECKLIST.md` - This file

---

## Quick Start (5 Minutes)

1. **Get Google Analytics ID:**
   - https://analytics.google.com → Create property → Copy `G-XXXXXXXXXX`

2. **Edit 3 lines:**
   - index.html line 28: Replace `G-XXXXXXXXXX`
   - index.html line 33: Replace `G-XXXXXXXXXX`
   - send-pdf-email.php line 52: Replace `YOUR_EMAIL@gmail.com`
   - view-stats.php line 3: Replace `CHANGE_THIS_PASSWORD`

3. **Upload files:**
   - index.html → public_html/
   - send-pdf-email.php → public_html/api/
   - log-purchase.php → public_html/api/
   - view-stats.php → public_html/api/

4. **Create logs folder:**
   - Hostinger File Manager → public_html/ → New Folder → `logs` → Permissions: 755

5. **Fix Stripe redirect:**
   - Stripe Dashboard → Payment Links → Edit → Change to `https://facialysis.com/?success=true`

6. **Test:**
   - Visit facialysis.com → Complete purchase → Check all 3 tracking methods!

---

🎉 **Ready to launch!**

You'll now track every purchase in 3 different ways:
- 📊 Google Analytics (trends & analytics)
- 📧 Email notifications (instant alerts)
- 💾 Server logs (detailed records)

**Total setup time:** 5-10 minutes
**Total cost:** $0/month

Start selling! 💰
