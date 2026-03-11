# Analytics Configuration Guide

You now have **3 tracking methods** set up! Here's how to configure each one:

---

## 1. Google Analytics Setup (5 minutes)

### Get Your Tracking ID:

1. Go to: https://analytics.google.com
2. Click **"Start measuring"** (or use existing account)
3. Create property:
   - Account name: **"SilentTraits"**
   - Property name: **"facialysis.com"**
4. Copy your **Measurement ID** (looks like: `G-XXXXXXXXXX`)

### Configure in index.html:

**Find line 28-29 in index.html:**
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
```

**Replace `G-XXXXXXXXXX` with your actual ID in TWO places:**
- Line 28: `...gtag/js?id=G-YOUR_ID_HERE"></script>`
- Line 33: `gtag('config', 'G-YOUR_ID_HERE');`

### What You'll See:

After setup, visit https://analytics.google.com to see:
- **Real-time purchases** (as they happen!)
- **Total revenue** (daily, weekly, monthly)
- **Conversion rate** (visitors → buyers)
- **Traffic sources** (where customers came from)
- **Demographics** (age, location, device)

**Dashboard Example:**
```
Today's Stats:
├─ Visitors: 245
├─ Purchases: 12
├─ Revenue: $228
└─ Conversion Rate: 4.9%
```

---

## 2. Email Notifications Setup (2 minutes)

### Configure in send-pdf-email.php:

**Find line 52 in api/send-pdf-email.php:**
```php
$headers .= "Bcc: YOUR_EMAIL@gmail.com\r\n";
```

**Replace with YOUR email:**
```php
$headers .= "Bcc: youractual@email.com\r\n";
```

### What You'll Get:

Every time someone purchases, you'll receive:
- **Instant email notification** on your phone/inbox
- **Copy of the PDF** they received
- **Their email address** (visible in email)
- **Their archetype** (in subject line)

**Perfect for**: Getting instant alerts without checking dashboards!

---

## 3. Server Logging Setup (5 minutes)

### Set Password in view-stats.php:

**Find line 3 in api/view-stats.php:**
```php
$correct_password = 'CHANGE_THIS_PASSWORD';
```

**Replace with a strong password:**
```php
$correct_password = 'MySecurePass123!';
```

### Access Your Stats:

1. Upload all files to Hostinger
2. Visit: **https://facialysis.com/api/view-stats.php**
3. Login with your password
4. See your dashboard!

### What You'll See:

**Live Dashboard:**
```
╔══════════════════════════════════════╗
║  Total Sales: 47                     ║
║  Total Revenue: $893.00              ║
║  Last 24 Hours: 8 sales              ║
║  Average Order: $19.00               ║
╚══════════════════════════════════════╝

Recent Purchases:
┌─────────────────────┬───────────────────────┬──────────────┬────────┐
│ Date & Time         │ Email                 │ Archetype    │ Price  │
├─────────────────────┼───────────────────────┼──────────────┼────────┤
│ 2024-12-06 15:23:45 │ user@email.com       │ The Guardian │ $19.00 │
│ 2024-12-06 14:12:33 │ another@email.com    │ The Leader   │ $19.00 │
│ 2024-12-06 13:45:22 │ test@example.com     │ The Advisor  │ $19.00 │
└─────────────────────┴───────────────────────┴──────────────┴────────┘
```

**Features:**
- Password protected
- Shows last 50 purchases
- Tracks IP addresses
- Real-time refresh

---

## Upload to Hostinger

### Files to Upload:

**Main file:**
- `index.html` → upload to `/public_html/`

**API files:**
- `api/send-pdf-email.php` → upload to `/public_html/api/`
- `api/log-purchase.php` → upload to `/public_html/api/`
- `api/view-stats.php` → upload to `/public_html/api/`

### Create logs directory:

1. In Hostinger File Manager
2. Navigate to `/public_html/`
3. Click **"New Folder"**
4. Name it: `logs`
5. Right-click → **Permissions** → Set to `755`

---

## Testing All 3 Methods

### Test Flow:

1. Visit: https://facialysis.com
2. Complete quiz → upload photo → pay
3. After success page:

**Check 1 - PDF Downloads:**
- PDF should auto-download
- Email should arrive in inbox

**Check 2 - Google Analytics:**
- Visit: https://analytics.google.com
- Go to **Reports** → **Real-time**
- You should see the purchase event!

**Check 3 - Email Notification:**
- Check YOUR email inbox
- You should have a BCC copy of customer's email

**Check 4 - Server Logs:**
- Visit: https://facialysis.com/api/view-stats.php
- Login with your password
- You should see the purchase logged!

---

## Comparison Table

| Feature | Google Analytics | Email Alerts | Server Logs |
|---------|------------------|--------------|-------------|
| **Real-time** | ✅ Yes | ✅ Instant | ✅ Yes |
| **Total revenue** | ✅ Yes | ❌ Manual count | ✅ Yes |
| **Charts/Trends** | ✅ Yes | ❌ No | ❌ No |
| **Customer emails** | ❌ No | ✅ Yes | ✅ Yes |
| **IP addresses** | ✅ Yes (aggregated) | ❌ No | ✅ Yes |
| **Traffic sources** | ✅ Yes | ❌ No | ❌ No |
| **Demographics** | ✅ Yes | ❌ No | ❌ No |
| **Phone notifications** | ❌ No | ✅ Yes | ❌ No |
| **Works offline** | ❌ No | ❌ No | ✅ Yes |
| **Privacy** | ☁️ Google servers | 📧 Email provider | 🔒 Your server |

---

## Costs

All three methods are **100% FREE**:

- **Google Analytics**: Free (up to 10M events/month)
- **Email Notifications**: Free (uses your hosting email)
- **Server Logging**: Free (uses ~1KB per purchase)

**Total monthly cost: $0**

---

## Troubleshooting

### Google Analytics not tracking?

1. Check if GA Measurement ID is correct (lines 28 & 33)
2. Visit: https://analytics.google.com → **Admin** → **Data Streams**
3. Wait 24 hours for data to appear (real-time is instant though)

### Email notifications not arriving?

1. Check spam/junk folder
2. Verify email in line 52 is correct
3. Test with: https://facialysis.com/api/test-endpoint.php

### Server logs not working?

1. Check `/public_html/logs/` folder exists
2. Check folder permissions (should be 755)
3. Check browser console for errors
4. Check file: `/public_html/logs/purchases.log` exists after first purchase

---

## Privacy & GDPR Compliance

**What data is collected:**
- Customer email address
- Purchase timestamp
- Archetype result
- IP address (server logs only)

**Data storage:**
- Google Analytics: 14 months (can be configured)
- Email: Stored in your email inbox
- Server logs: Forever (until you delete the log file)

**User rights:**
You should add a Privacy Policy mentioning:
- Google Analytics usage
- Email storage for purchase confirmation
- Server logging for business records

---

## Next Steps

1. **Configure Google Analytics** (replace G-XXXXXXXXXX)
2. **Set your email** in send-pdf-email.php (line 52)
3. **Set password** in view-stats.php (line 3)
4. **Upload files** to Hostinger
5. **Test purchase** with Stripe test card
6. **Check all 3 dashboards** to confirm tracking works!

---

## Quick Reference

**Google Analytics:**
- Dashboard: https://analytics.google.com
- Real-time: Reports → Real-time → Events

**Email Notifications:**
- Check: Your email inbox (BCC copy)
- Configure: api/send-pdf-email.php line 52

**Server Logs:**
- Dashboard: https://facialysis.com/api/view-stats.php
- Password: Set in api/view-stats.php line 3
- Log file: /public_html/logs/purchases.log

---

## Support

If tracking isn't working:

1. Check browser console (F12) for errors
2. Verify all files uploaded correctly
3. Test each method individually
4. Check Hostinger error logs: **Advanced** → **Error Logs**

**Remember:** Fix the Stripe redirect URL first!
- Change from: `http://localhost:8000/?success=true`
- Change to: `https://facialysis.com/?success=true`
- Location: Stripe Dashboard → Payment Links → Edit

Otherwise the 501 error will prevent email/logging from working!

---

🎉 **You're all set!**

You'll now see purchases in:
1. Google Analytics dashboard
2. Your email inbox
3. facialysis.com/api/view-stats.php

**Start tracking your sales!** 💰
