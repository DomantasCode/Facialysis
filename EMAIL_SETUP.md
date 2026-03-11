# Email PDF Delivery Setup Guide

## Overview

Your SilentTraits app now automatically:
1. ✅ Downloads PDF to user's device
2. ✅ Sends PDF via email to user's inbox

Both happen automatically after payment!

---

## Quick Setup (5 minutes)

### Step 1: Upload Email Script

Upload `api/send-pdf-email.php` to Hostinger:
```
public_html/
└── api/
    ├── send-pdf-email.php  (NEW - upload this)
    └── generate-insights.php (already there)
```

### Step 2: Configure Email Settings

Open `send-pdf-email.php` and change this line:

**Line 42:**
```php
$fromEmail = "noreply@yourdomain.com"; // Change to: noreply@your-actual-domain.com
```

**Example:**
If your domain is `silenttraits.com`:
```php
$fromEmail = "noreply@silenttraits.com";
```

**Note:** Reply-To automatically uses the user's email (the one they entered in the quiz), so they can forward or reply to themselves.

### Step 3: Test It!

1. Complete purchase flow
2. Check your email inbox
3. You should receive:
   - Subject: "Your SilentTraits Analysis Report - [Archetype Name]"
   - Beautiful HTML email
   - PDF attachment

---

## Email Template Preview

Users will receive this email:

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
        SilentTraits
    Your Silent Script Analysis
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Your Report is Ready!

Thank you for completing your SilentTraits
analysis. Your personalized report has been
generated and is attached to this email.

Your Archetype: The Observant Guardian

Your comprehensive 15+ page report includes:
• Detailed archetype analysis
• Stress marker assessment
• Ancestral lineage mapping
• Vitality & longevity score
• Personality deep dive
• Life purpose alignment
• Relationship dynamics
• Career insights
• Personalized health recommendations
• Scientific background

📎 SilentTraits-Report.pdf (attached)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
This report was sent to: user@example.com
© 2025 SilentTraits. All rights reserved.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## How It Works

### User Flow:
1. User completes quiz + uploads photo
2. User enters email address
3. User makes payment ($19)
4. Success page shows progress:
   - "Preparing your personalized report..."
   - "Optimizing your photo..."
   - "Analyzing your facial features..."
   - "Generating your report..."
   - "Sending report to your email..." ← NEW!
5. PDF downloads automatically
6. Email arrives in inbox with PDF attached

### Technical Flow:
```
Client (Browser)
    ↓ 1. Generate PDF
    ↓ 2. Convert to Base64
    ↓ 3. POST to /api/send-pdf-email.php

Server (PHP)
    ↓ 4. Validate email
    ↓ 5. Decode PDF
    ↓ 6. Create HTML email
    ↓ 7. Attach PDF
    ↓ 8. Send via mail()

User's Inbox
    ↓ 9. Receive email
    ✓ 10. Open PDF attachment
```

---

## Troubleshooting

### Email Not Arriving?

**Check 1: Spam Folder**
- Gmail often puts automated emails in Spam
- Tell users to check spam/junk

**Check 2: PHP Mail Enabled**
1. Create `test-email.php` in `public_html`:
```php
<?php
$to = "your-email@gmail.com"; // Your email
$subject = "Test Email";
$message = "If you receive this, email works!";
$headers = "From: noreply@yourdomain.com";

if (mail($to, $subject, $message, $headers)) {
    echo "Email sent! Check your inbox.";
} else {
    echo "Email failed. Contact Hostinger support.";
}
?>
```

2. Visit: `https://yourdomain.com/test-email.php`
3. Check if email arrives

**Check 3: Email Logs**
- Hostinger Panel → Advanced → Error Logs
- Look for mail() errors

### Email Goes to Spam?

**Fix 1: Add SPF Record**
In Hostinger DNS settings, add:
```
Type: TXT
Name: @
Value: v=spf1 include:_spf.hostinger.com ~all
```

**Fix 2: Add DKIM**
Contact Hostinger support to enable DKIM for your domain.

**Fix 3: Use Subdomain Email**
Create a real email at your hosting:
```php
$fromEmail = "reports@yourdomain.com"; // or hello@, info@, etc.
```

This looks more professional than "noreply@" and improves deliverability.

### Alternative: Use SMTP (More Reliable)

If PHP mail() doesn't work well, use PHPMailer with SMTP:

1. Download PHPMailer: https://github.com/PHPMailer/PHPMailer
2. Upload to `public_html/phpmailer/`
3. Update `send-pdf-email.php` to use SMTP

I can provide detailed SMTP setup if needed!

---

## Advanced: Email Customization

### Change Email Template

Edit `send-pdf-email.php` around lines 50-120 to customize:
- Email colors
- Logo (add image URL)
- Text content
- Button styles

### Add Email Tracking

Add tracking pixel to see when emails are opened:
```html
<img src="https://yourdomain.com/track.php?email=<?php echo urlencode($toEmail); ?>" width="1" height="1" />
```

### Multiple Languages

Detect user language and send email in their language:
```php
$language = $input['language'] ?? 'en';

if ($language === 'lt') {
    $subject = "Jūsų SilentTraits Analizės Ataskaita - $archetype";
    // Lithuanian email body...
}
```

---

## Cost

**Email sending via PHP mail():** FREE
- Unlimited emails
- No monthly fees
- Included with Hostinger

**If using SMTP service:**
- SendGrid: 100 emails/day free
- Mailgun: 5,000 emails/month free
- Amazon SES: $0.10 per 1,000 emails

---

## Testing Checklist

- [ ] Email arrives in inbox (not spam)
- [ ] PDF attachment opens correctly
- [ ] HTML email displays properly
- [ ] Links work (if you add any)
- [ ] Sender name shows "SilentTraits"
- [ ] Subject line includes archetype
- [ ] Test on Gmail
- [ ] Test on Outlook/Hotmail
- [ ] Test on Yahoo Mail
- [ ] Test on mobile email apps

---

## Email Delivery Stats

After deploying, monitor:
- **Delivery rate:** 95%+ should arrive
- **Spam rate:** <5% should go to spam
- **Open rate:** 60-80% typical for receipt emails
- **Download rate:** Most will download from browser, email is backup

---

## Support

If emails aren't working:
1. Check Hostinger error logs
2. Test with `test-email.php` script
3. Contact Hostinger support chat
4. They can enable/fix mail() function

---

## 🎉 You're Done!

Your users now get:
1. ✅ Instant PDF download in browser
2. ✅ Email with PDF attachment as backup
3. ✅ Beautiful branded email experience

Total cost: **$0** (included with Hostinger hosting)

Upload the files and test it!
