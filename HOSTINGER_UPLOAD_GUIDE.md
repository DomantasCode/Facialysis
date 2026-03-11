# Hostinger Upload & Testing Guide

## Step 1: Login to Hostinger

1. Go to: https://hpanel.hostinger.com
2. Login with your credentials
3. Click on your **facialysis.com** domain

---

## Step 2: Open File Manager

1. In Hostinger panel, click **Files** → **File Manager**
2. Navigate to: `public_html`
3. This is where your website files go

---

## Step 3: Upload Files

### Option A: File Manager Upload (Easiest)

**Upload Main File:**
1. In File Manager, click **Upload Files** button (top right)
2. Select: `C:\Users\doman\Downloads\facialysis\index.html`
3. Wait for upload to complete (100%)
4. **IMPORTANT:** If there's already an `index.html`, click **Replace**

**Upload API Files:**
1. In File Manager, check if `api` folder exists
   - If NOT: Click **New Folder** → name it `api`
2. Click on `api` folder to open it
3. Click **Upload Files**
4. Select both:
   - `send-pdf-email.php`
   - `generate-insights.php` (if you want AI - optional)
5. Wait for upload

### Option B: FTP Upload (If File Manager doesn't work)

1. Download FileZilla: https://filezilla-project.org
2. Get FTP credentials from Hostinger:
   - Hostinger Panel → **Files** → **FTP Accounts**
   - Note: Host, Username, Password
3. Connect via FileZilla
4. Upload files to `public_html/`

---

## Step 4: Verify File Structure

In File Manager, you should see:

```
public_html/
├── index.html          ✓ (your main file)
├── api/
│   └── send-pdf-email.php  ✓ (email script)
└── (other files...)
```

---

## Step 5: Set File Permissions

1. Right-click on `api/send-pdf-email.php`
2. Click **Permissions** or **Change Permissions**
3. Set to: **644** or **755**
4. Click **Save**

---

## Step 6: Test Your Site

### Test 1: Check if Site Loads

Visit: **https://facialysis.com**

**Expected:** You should see your SilentTraits landing page

**If NOT working:**
- Check if `index.html` is in `public_html/` (not in subfolder)
- Clear browser cache (Ctrl+Shift+Delete)
- Try incognito/private mode

---

### Test 2: Complete Full Flow

1. **Visit:** https://facialysis.com
2. **Upload a photo** (any face photo)
3. **Complete quiz** (answer all 7 questions)
4. **Enter your email** (use your real email to test!)
5. **Click "Unlock My Analysis"**
6. **Complete Stripe payment:**
   - Card: `4242 4242 4242 4242`
   - Expiry: `12/25`
   - CVC: `123`
   - ZIP: `12345`
7. **Wait on success page:**
   - You should see progress indicators
   - PDF should download to your Downloads folder
   - Check your email inbox!

---

### Test 3: Check Email Delivery

**Within 1-2 minutes, check your email:**

✅ **Success looks like:**
- Subject: "Your SilentTraits Analysis Report - [Your Archetype]"
- From: SilentTraits <info@facialysis.com>
- Beautiful HTML email
- PDF attachment: `SilentTraits-Report.pdf`

❌ **If email NOT received:**
1. Check **Spam/Junk** folder
2. Check Hostinger error logs (see below)
3. Try test email script (see below)

---

## Troubleshooting

### Issue 1: Site Shows 404 or "Not Found"

**Fix:**
1. File Manager → check `index.html` is in `public_html/`
2. NOT in `public_html/facialysis/` or subfolder
3. Name must be exactly: `index.html` (lowercase)

---

### Issue 2: PDF Doesn't Download

**Check Browser Console:**
1. Press `F12` on success page
2. Go to **Console** tab
3. Look for errors
4. Screenshot and share if needed

**Common fixes:**
- Clear browser cache
- Try different browser
- Check if pdfmake CDN loaded (Network tab)

---

### Issue 3: Email Not Arriving

**Quick Test - Send Test Email:**

1. File Manager → Create new file: `test-email.php`
2. Paste this code:

```php
<?php
$to = "YOUR_EMAIL@gmail.com"; // Your actual email
$subject = "Hostinger Email Test";
$message = "If you receive this, email works!";
$headers = "From: info@facialysis.com\r\n";
$headers .= "Reply-To: info@facialysis.com\r\n";

if (mail($to, $subject, $message, $headers)) {
    echo "✓ Email sent successfully! Check your inbox.";
} else {
    echo "✗ Email failed. Check error logs.";
}
?>
```

3. Save file
4. Visit: `https://facialysis.com/test-email.php`
5. Check email inbox

**If test email works BUT PDF email doesn't:**
- Check browser console for errors
- Check if PDF is generating correctly first

**If test email also fails:**
- Contact Hostinger support chat
- Ask them to enable PHP `mail()` function
- Or ask for SMTP credentials

---

### Issue 4: Check Error Logs

1. Hostinger Panel → **Advanced** → **Error Logs**
2. Look for recent errors
3. Search for keywords: `mail`, `send-pdf-email`, `404`

---

### Issue 5: Stripe Redirect Not Working

**Check Stripe Payment Link Settings:**

1. Go to: https://dashboard.stripe.com/test/payment-links
2. Find your payment link
3. Click **Edit**
4. Scroll to **"After payment"**
5. Set redirect URL to: `https://facialysis.com/?success=true`
6. Save

---

## Testing Checklist

### Before Going Live:

- [ ] Site loads at https://facialysis.com
- [ ] Can upload photo
- [ ] Can complete all 7 quiz questions
- [ ] Email input saves
- [ ] Stripe payment works
- [ ] Success page shows after payment
- [ ] PDF downloads automatically
- [ ] PDF opens and has all 12+ pages
- [ ] PDF shows uploaded photo
- [ ] PDF shows correct archetype
- [ ] Email arrives within 2 minutes
- [ ] Email has PDF attachment
- [ ] Email displays properly (HTML)
- [ ] PDF attachment opens from email
- [ ] Test on mobile device
- [ ] Test on different browser

### Performance Tests:

- [ ] Page loads in < 3 seconds
- [ ] Photo upload works (up to 5MB images)
- [ ] Quiz is smooth/responsive
- [ ] PDF generates in < 10 seconds
- [ ] Email arrives in < 2 minutes

---

## Quick Reference - File Locations

**Main Website:**
- URL: https://facialysis.com
- Files: `/public_html/index.html`

**Email Script:**
- Endpoint: https://facialysis.com/api/send-pdf-email.php
- Files: `/public_html/api/send-pdf-email.php`

**Test Email:**
- URL: https://facialysis.com/test-email.php
- Files: `/public_html/test-email.php`

---

## Common File Manager Actions

**Upload File:**
1. Open folder
2. Click "Upload Files" button
3. Select file
4. Wait for 100%

**Edit File:**
1. Right-click file
2. Click "Edit"
3. Make changes
4. Click "Save" (top right)

**Delete File:**
1. Right-click file
2. Click "Delete"
3. Confirm

**Download File:**
1. Right-click file
2. Click "Download"

---

## Need Help?

**Hostinger Support:**
- Click chat icon (bottom right in Hostinger panel)
- Available 24/7
- Very helpful!

**Common Questions to Ask Support:**
- "Can you enable PHP mail() function for my domain?"
- "Why are my emails going to spam?"
- "Can you help me enable DKIM for facialysis.com?"

---

## Ready to Go Live!

Once testing passes:

1. ✅ Update Stripe to **Live Mode**
2. ✅ Change payment link to live version
3. ✅ Test with real $19 payment (refund yourself)
4. ✅ Share your link: https://facialysis.com

---

## 🎉 You're Live!

Your SilentTraits app is now running on Hostinger with:
- ✅ PDF generation (15+ pages, personalized)
- ✅ Email delivery (PDF attachment)
- ✅ Stripe payments ($19)
- ✅ Professional design
- ✅ Mobile responsive

**Total monthly cost:** ~$3-5 (Hostinger hosting only)

Start promoting and making sales! 💰
