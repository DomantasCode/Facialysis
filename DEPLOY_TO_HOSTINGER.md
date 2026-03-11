# Facialysis - Hostinger Deployment Guide

Complete step-by-step guide to deploy your Facialysis app to Hostinger.

## Table of Contents
- [Prerequisites](#prerequisites)
- [File Structure](#file-structure)
- [Deployment Steps](#deployment-steps)
- [Post-Deployment Configuration](#post-deployment-configuration)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required
- **Hostinger hosting account** with cPanel access
- **Domain name** connected to Hostinger (e.g., facialysis.com)
- **FTP client** (FileZilla recommended) OR use cPanel File Manager
- **Stripe account** with production payment link configured

### Optional
- **Google Gemini API key** (for AI-generated PDF insights)
- **Email forwarding** set up for noreply@facialysis.com

---

## File Structure

Your current local directory structure:

```
C:\Users\doman\Downloads\facialysis\
├── index.html                  # Landing page (root)
├── assets/                     # Landing page JS bundle
│   └── index-T3rY_IT4.js
├── favicon.svg                 # Site favicon
├── favicon.ico                 # Fallback favicon
├── analysis/                   # Quiz app (at /analysis route)
│   ├── index.html             # Quiz app entry point
│   ├── css/
│   │   └── styles.css         # Quiz app styles
│   ├── js/
│   │   ├── app.js             # Main app logic
│   │   ├── config.js          # Configuration
│   │   ├── utils.js           # Utilities
│   │   ├── components/        # React components
│   │   │   ├── QuizPage.js
│   │   │   ├── PhotoUploadPage.js
│   │   │   ├── ScanningPage.js
│   │   │   ├── ResultsPage.js
│   │   │   ├── SuccessPage.js
│   │   │   └── LockedResultCard.js
│   │   └── pdf/
│   │       └── pdfGenerator.js
│   └── api/                    # PHP backend (optional)
│       ├── generate-insights.php
│       ├── send-pdf-email.php
│       └── log-purchase.php
└── landing/                    # Source code (DO NOT upload)
    ├── src/
    ├── dist/                   # Built files (already in root)
    └── node_modules/
```

**Files to upload to Hostinger:**
- `index.html` → root of public_html/
- `assets/` → public_html/assets/
- `favicon.svg` → public_html/
- `favicon.ico` → public_html/ (if you have it)
- `analysis/` → entire folder to public_html/analysis/

**DO NOT upload:**
- `landing/` folder (source code only)
- Any `.md` documentation files
- `node_modules/` folder

---

## Deployment Steps

### Step 1: Access Hostinger

1. Go to https://hpanel.hostinger.com
2. Log in with your Hostinger credentials
3. Select your website (facialysis.com)
4. You'll see the Hostinger control panel (hPanel)

### Step 2: Prepare File Manager

**Option A: Using File Manager (Recommended for Beginners)**

1. In hPanel, click **"File Manager"** in the left sidebar
2. Navigate to **`public_html/`** directory
3. **IMPORTANT:** Delete ALL default Hostinger files:
   - `index.html` (default welcome page)
   - `default.php` (if exists)
   - Any other default files
4. Ensure `public_html/` is empty before uploading

**Option B: Using FTP (Recommended for Developers)**

1. In hPanel, go to **"Files"** → **"FTP Accounts"**
2. Create a new FTP account OR note existing credentials:
   - **FTP Hostname:** ftp.facialysis.com or IP address
   - **FTP Username:** your_username@facialysis.com
   - **FTP Password:** (set your password)
   - **Port:** 21
3. Open FileZilla (download from https://filezilla-project.org)
4. Connect using credentials from step 2
5. Navigate to `/public_html/` on remote server

### Step 3: Upload Files

#### Using File Manager:

1. In File Manager, click **"Upload"** button (top toolbar)
2. Upload files in this order:

   **a) Upload index.html:**
   - Select `index.html` from your local `facialysis/` folder
   - Upload to root of `public_html/`

   **b) Upload assets folder:**
   - Click "Upload" → "Upload Folder" (or zip it first)
   - Select `assets/` folder
   - Upload to `public_html/`

   **c) Upload favicon:**
   - Upload `favicon.svg` to `public_html/`

   **d) Upload analysis folder:**
   - **Best method:** Zip the `analysis/` folder locally first
   - Upload `analysis.zip` to `public_html/`
   - Right-click `analysis.zip` → **"Extract"**
   - Delete `analysis.zip` after extraction

3. Verify final structure:
   ```
   public_html/
   ├── index.html
   ├── assets/
   │   └── index-T3rY_IT4.js
   ├── favicon.svg
   └── analysis/
       ├── index.html
       ├── css/
       ├── js/
       └── api/
   ```

#### Using FTP (FileZilla):

1. In FileZilla, local site (left pane): navigate to `C:\Users\doman\Downloads\facialysis\`
2. Remote site (right pane): navigate to `/public_html/`
3. Delete all files in remote `public_html/`
4. Drag and drop from left to right:
   - `index.html`
   - `assets/` folder
   - `favicon.svg`
   - `analysis/` folder
5. Wait for upload to complete (watch bottom queue panel)

### Step 4: Set File Permissions

**Important for PHP files to work:**

1. In File Manager, navigate to `public_html/analysis/api/`
2. Right-click each `.php` file → **"Permissions"**
3. Set to **644** (rw-r--r--):
   - Owner: Read + Write
   - Group: Read only
   - Public: Read only
4. For folders, use **755**:
   - `analysis/` → 755
   - `analysis/css/` → 755
   - `analysis/js/` → 755
   - `analysis/api/` → 755

### Step 5: Enable HTTPS (SSL Certificate)

1. In hPanel, go to **"Security"** → **"SSL"**
2. If not already enabled:
   - Click **"Install SSL"**
   - Select **"Let's Encrypt"** (FREE)
   - Click **"Install"**
3. Enable **"Force HTTPS"**:
   - Go to **"Advanced"** → **"Force HTTPS"**
   - Toggle ON
   - Or add to `.htaccess`:
     ```apache
     RewriteEngine On
     RewriteCond %{HTTPS} off
     RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
     ```

---

## Post-Deployment Configuration

### 1. Configure PHP Version

1. In hPanel, go to **"Advanced"** → **"PHP Configuration"**
2. Select **PHP 8.0** or **PHP 8.1** (recommended)
3. Click **"Save"**

### 2. Set Up Email for PDF Delivery (Optional)

If you're using the PHP email functionality:

1. Go to hPanel → **"Emails"** → **"Forwarders"**
2. Create email forwarder:
   - **Address to forward:** noreply@facialysis.com
   - **Destination:** your-admin-email@gmail.com
3. Click **"Create"**

### 3. Configure Google Gemini API (Optional)

If using AI-generated PDF insights:

**Option A: Environment Variable (Most Secure)**

1. hPanel → **"Advanced"** → **"PHP Configuration"**
2. Find "Environment Variables" or "PHP Options"
3. Add:
   - **Variable:** `GOOGLE_GEMINI_API_KEY`
   - **Value:** `YOUR_API_KEY_HERE`

**Option B: Direct in PHP File (Quick Test)**

1. Edit `public_html/analysis/api/generate-insights.php`
2. Find line ~19:
   ```php
   $apiKey = getenv('GOOGLE_GEMINI_API_KEY') ?: '';
   ```
3. Replace with:
   ```php
   $apiKey = 'YOUR_ACTUAL_API_KEY';
   ```
4. **⚠️ WARNING:** Not recommended for production (security risk)

### 4. Verify Stripe Configuration

Your Stripe link is already configured in the code. Verify it's correct:

1. Open `public_html/analysis/js/app.js` in File Manager
2. Find line 43:
   ```javascript
   const STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/cNifZhdGg2a81k57uA67S01';
   ```
3. Ensure this is your **production** Stripe Payment Link (no `test_`)

---

## Testing

### Test Checklist

Open your browser and test each step:

**1. Landing Page Test**
- [ ] Visit https://facialysis.com
- [ ] Landing page loads correctly
- [ ] Favicon displays in browser tab
- [ ] "Reveal My Archetype" button works
- [ ] Button redirects to /analysis

**2. Quiz App Test**
- [ ] Visit https://facialysis.com/analysis
- [ ] Quiz page loads
- [ ] Progress bar shows
- [ ] All 7 questions advance correctly
- [ ] Quiz data saves in localStorage

**3. Photo Upload Test**
- [ ] "Take Photo" button opens camera
- [ ] Camera permission request appears
- [ ] Can capture photo
- [ ] "Upload Photo" button works
- [ ] Can select image from device
- [ ] Face detection validates photo

**4. Scanning Test**
- [ ] Scanning animation plays
- [ ] Progress bar animates 0-100%
- [ ] Status messages cycle correctly
- [ ] Email popup appears after 15 seconds
- [ ] Can enter email and continue

**5. Results Page Test**
- [ ] Results page shows uploaded photo
- [ ] Personalized archetype displays
- [ ] Countdown timer works
- [ ] Preview cards show (blurred)
- [ ] "Get Complete Analysis" button visible

**6. Payment Test**
- [ ] Click "Get My Complete Analysis"
- [ ] Redirects to Stripe checkout
- [ ] Use test card: 4242 4242 4242 4242
- [ ] Payment processes
- [ ] Redirects back to success page

**7. Success Page Test**
- [ ] Success page loads after payment
- [ ] Shows thank you message
- [ ] Displays purchased archetype
- [ ] PDF download button works (if configured)

**8. Mobile Test**
- [ ] Test on mobile device (or Chrome DevTools mobile view)
- [ ] All pages responsive
- [ ] Buttons clickable on mobile
- [ ] Forms usable on touch screen

### Performance Test

1. Test page load speed: https://pagespeed.web.dev/
2. Enter: `https://facialysis.com`
3. Aim for:
   - **Performance:** > 90
   - **Accessibility:** > 95
   - **Best Practices:** > 90

---

## Troubleshooting

### Landing Page Issues

**Problem:** Landing page not loading / 404 error
**Solution:**
- Ensure `index.html` is directly in `public_html/` (not in a subfolder)
- Check file name is exactly `index.html` (lowercase)
- Clear browser cache: Ctrl+Shift+R

**Problem:** Assets not loading / broken JavaScript
**Solution:**
- Verify `assets/` folder uploaded correctly
- Check file path in browser console (F12 → Console tab)
- Ensure `assets/index-T3rY_IT4.js` exists
- Check file permissions: `assets/` folder should be 755

### /analysis App Issues

**Problem:** /analysis shows 404 error
**Solution:**
- Verify `analysis/` folder exists in `public_html/`
- Check `analysis/index.html` exists
- Folder permissions should be 755
- Clear browser cache

**Problem:** Quiz not advancing / JavaScript errors
**Solution:**
- Open browser console (F12)
- Look for red errors
- Verify all JS files in `analysis/js/` uploaded
- Check file paths are correct (case-sensitive on Linux)

### PHP Issues

**Problem:** PHP files download instead of executing
**Solution:**
- Ensure PHP 7.4+ is enabled in hPanel
- Check file extension is `.php` (not `.php.txt`)
- File permissions: `.php` files should be 644

**Problem:** Email not sending
**Solution:**
- Verify sender email exists in hPanel → Emails
- Check spam folder
- Enable PHP `mail()` function in PHP Configuration
- Test with simple PHP mail script

### Payment Issues

**Problem:** Payment button doesn't work
**Solution:**
- Verify Stripe link in `analysis/js/app.js` line 43
- Should be production link (no `test_`)
- Must start with `https://buy.stripe.com/`
- Clear browser cache

**Problem:** Not redirected back after payment
**Solution:**
- Check Stripe Payment Link settings
- Success URL should be: `https://facialysis.com/analysis?success=true`
- Ensure HTTPS is enabled

### General Issues

**Problem:** White screen / blank page
**Solution:**
- Check browser console for errors (F12)
- Verify all files uploaded correctly
- Test in incognito mode
- Clear browser cache completely

**Problem:** Slow loading times
**Solution:**
- Enable Gzip compression in hPanel
- Optimize images (compress before uploading)
- Enable browser caching via `.htaccess`

**Problem:** Mixed content warnings (HTTP/HTTPS)
**Solution:**
- Ensure Force HTTPS is enabled
- Check all resources load via HTTPS
- Update any hardcoded HTTP links to HTTPS

---

## Performance Optimization (Optional)

### Enable Gzip Compression

Add to `.htaccess` in `public_html/`:

```apache
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>
```

### Browser Caching

Add to `.htaccess`:

```apache
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
</IfModule>
```

### CDN (Advanced)

1. Sign up for Cloudflare (free plan)
2. Add your domain to Cloudflare
3. Update nameservers in Hostinger domain settings
4. Enable Cloudflare caching and optimization

---

## Security Checklist

- [ ] HTTPS/SSL enabled and forced
- [ ] PHP version updated to 8.0+
- [ ] File permissions correct (644 for files, 755 for folders)
- [ ] No sensitive data in client-side JavaScript
- [ ] API keys stored as environment variables (not in code)
- [ ] Email forwarding configured for noreply@
- [ ] Test card removed from production Stripe link

---

## Backup Strategy

### Automated Backups

Hostinger provides automatic backups:
1. hPanel → **"Files"** → **"Backups"**
2. Enable weekly backups
3. Download backup copies monthly

### Manual Backup

1. Download entire `public_html/` folder via FTP
2. Store locally or in cloud storage
3. Backup before making major changes
4. Keep at least 3 versions (current, previous, older)

---

## Analytics Configuration

Already configured in `analysis/index.html`:

**Google Analytics:**
- Tracking ID: `G-CETLZB9721`
- No additional setup needed

**Meta Pixel (Facebook):**
- Pixel ID: `845580108332866`
- No additional setup needed

View analytics:
- Google Analytics: https://analytics.google.com
- Meta Events Manager: https://business.facebook.com/events_manager

---

## Support Resources

- **Hostinger Support:** Live chat in hPanel (bottom right)
- **Hostinger Knowledge Base:** https://support.hostinger.com
- **Stripe Documentation:** https://stripe.com/docs
- **Check Error Logs:** hPanel → Advanced → Error Logs

---

## Deployment Checklist

Print this checklist and check off as you go:

### Pre-Deployment
- [ ] Stripe production payment link configured
- [ ] All files tested locally
- [ ] Backup of current files made

### Upload
- [ ] Logged into Hostinger hPanel
- [ ] Deleted default files in public_html/
- [ ] Uploaded index.html to root
- [ ] Uploaded assets/ folder
- [ ] Uploaded favicon.svg
- [ ] Uploaded analysis/ folder (entire)
- [ ] Verified file structure matches expected

### Configuration
- [ ] PHP 8.0+ enabled
- [ ] File permissions set (644 for PHP, 755 for folders)
- [ ] HTTPS/SSL enabled and forced
- [ ] Email forwarding configured (optional)
- [ ] Google Gemini API key set (optional)

### Testing
- [ ] Landing page loads at facialysis.com
- [ ] /analysis app loads correctly
- [ ] Quiz completes all 7 questions
- [ ] Photo upload works (camera + file)
- [ ] Face detection validates photos
- [ ] Scanning animation completes
- [ ] Email popup appears
- [ ] Results page displays
- [ ] Payment redirects to Stripe
- [ ] Success page loads after payment
- [ ] Mobile responsive (tested on phone)

### Post-Deployment
- [ ] Performance tested (PageSpeed)
- [ ] Analytics tracking verified
- [ ] All links working
- [ ] No console errors
- [ ] Backup created

---

## You're Live!

Your Facialysis app is now deployed and accessible at:
- **Landing Page:** https://facialysis.com
- **Quiz App:** https://facialysis.com/analysis

Monitor your first few users closely and check error logs regularly for the first week.

**Questions?** Check the DEVELOPER_GUIDE.md for customization options.
