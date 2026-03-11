# Facialysis Deployment Guide

## 📁 File Structure

Your Facialysis project now has TWO parts:

```
facialysis.com/
├── index.html              ← Landing page (root domain)
├── assets/                 ← Landing page JavaScript
│   └── index-DUfVylsX.js
├── .htaccess              ← Apache configuration
└── analysis/              ← Quiz/Analysis app (subdirectory)
    ├── index.html         ← Quiz app entry point
    ├── js/                ← App JavaScript
    ├── css/               ← App styles
    ├── api/               ← PHP backend
    └── logo.png
```

## 🌐 URL Structure

- **facialysis.com** → Landing page (what you created with nanobanana)
- **facialysis.com/analysis** → Quiz app (starts the analysis process)
- **Facebook Ads** → Can still point to facialysis.com/analysis directly

## 📤 Hostinger Deployment Steps

### Step 1: Upload to Hostinger

**Via File Manager:**
1. Log in to Hostinger → Websites → Manage → File Manager
2. Go to `public_html/` folder
3. Upload these files/folders from `C:\Users\doman\Downloads\facialysis\`:
   - `index.html` ← Landing page
   - `assets/` folder ← Landing page JS
   - `.htaccess` ← Server config
   - `analysis/` folder ← Entire quiz app

**Via FTP:**
1. Use FileZilla or WinSCP
2. Connect to your Hostinger FTP
3. Upload everything to `public_html/`

### Step 2: Set File Permissions

In File Manager, set permissions:
- All `.php` files in `analysis/api/` → **644**
- `analysis/api/` folder → **755**
- `.htaccess` → **644**

### Step 3: Configure API Keys

Edit these files in Hostinger File Manager:

**1. `public_html/analysis/api/generate-insights.php` (line 17):**
```php
$apiKey = 'YOUR_GOOGLE_GEMINI_API_KEY_HERE';
```

**2. `public_html/analysis/api/send-pdf-email.php` (line 5-7):**
```php
$apiKey = 'YOUR_BREVO_API_KEY_HERE';
$senderEmail = 'noreply@facialysis.com';
$senderName = 'Facialysis';
```

### Step 4: Test Your Site

1. **Landing Page**: Visit `https://facialysis.com`
   - Should show the new landing page with hero section
   - Click "Start Free Analysis" button

2. **Quiz App**: Should redirect to `https://facialysis.com/analysis`
   - Complete the 7-question quiz
   - Upload a photo
   - Check if scanning works
   - Enter email
   - Verify results page loads

3. **Payment Flow**: Click "Get My Complete Analysis"
   - Should redirect to Stripe checkout
   - Test with Stripe test card: 4242 4242 4242 4242

## 🎯 Facebook Ads Setup

You have TWO options:

### Option A: Direct to Quiz (Current Setup)
- Ads link: `https://facialysis.com/analysis`
- Bypasses landing page
- Users go straight to quiz
- Good for warm traffic who already know about you

### Option B: Landing Page First (Recommended for Cold Traffic)
- Ads link: `https://facialysis.com`
- Shows landing page with benefits, testimonials, FAQ
- Users click CTA button to start analysis
- Better for cold traffic who need convincing

**You can run both!** Test to see which converts better.

## ✅ Post-Deployment Checklist

- [ ] Landing page loads at facialysis.com
- [ ] All CTA buttons link to /analysis
- [ ] Quiz loads at facialysis.com/analysis
- [ ] Photo upload works
- [ ] Face detection works (sees your face)
- [ ] Email capture modal appears after scanning
- [ ] Results page displays
- [ ] Stripe payment link works
- [ ] SSL certificate is active (https://)
- [ ] Mobile responsive (test on phone)

## 🔧 Troubleshooting

### Landing page shows but buttons don't work
- Check browser console (F12) for JavaScript errors
- Verify `/assets/index-DUfVylsX.js` file uploaded correctly
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

### Quiz app not loading at /analysis
- Verify `analysis/index.html` exists in public_html
- Check .htaccess file is uploaded
- Verify folder permissions (755 for folders, 644 for files)

### "404 Not Found" errors
- Make sure .htaccess is in public_html root
- Contact Hostinger support to enable mod_rewrite

### Photos not uploading
- Check browser console for errors
- Verify you're using HTTPS (not HTTP)
- Test with different image sizes

## 📊 Analytics

Both pages are tracked:
- **Google Analytics**: G-CETLZB9721
- **Facebook Pixel**: 845580108332866

Track these goals:
1. Landing page → Quiz start (button clicks on /analysis links)
2. Quiz completion
3. Email capture
4. Payment completion

## 🎨 Future Updates

### To update landing page:
1. Edit files in `C:\Users\doman\Downloads\facialysis\landing\`
2. Run `npm run build`
3. Upload `dist/index.html` and `dist/assets/` to Hostinger root

### To update quiz app:
1. Edit files in `C:\Users\doman\Downloads\facialysis\analysis\`
2. Upload changed files directly to Hostinger `/analysis` folder

## 📞 Need Help?

**Landing page issues**: Check browser console (F12)
**Quiz app issues**: Check console + check `HOSTINGER_DEPLOYMENT.md`
**Payment issues**: See `STRIPE_SETUP_GUIDE.md`
**Email issues**: See `EMAIL_SETUP.md`

---

## 🚀 Quick Deploy Checklist

```
□ Upload index.html to public_html/
□ Upload assets/ folder to public_html/
□ Upload analysis/ folder to public_html/
□ Upload .htaccess to public_html/
□ Set file permissions (644 for files, 755 for folders)
□ Add Gemini API key to analysis/api/generate-insights.php
□ Add Brevo API key to analysis/api/send-pdf-email.php
□ Test landing page at facialysis.com
□ Test quiz at facialysis.com/analysis
□ Test full flow: landing → quiz → payment
□ Update Facebook ad links if needed
```

**You're ready to deploy!** 🎉
