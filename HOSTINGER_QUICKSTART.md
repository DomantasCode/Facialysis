# Hostinger Deployment - Quick Start ⚡

## 30-Minute Setup Guide

### Step 1: Get API Key (5 minutes)
1. Go to https://aistudio.google.com/app/apikey
2. Sign in with Google
3. Click "Create API Key"
4. Copy the key (starts with `AIza...`)
5. Save it in a text file

### Step 2: Upload Files (5 minutes)
1. Log into Hostinger File Manager
2. Go to `public_html`
3. Upload:
   - `index.html`
   - `api/` folder (with `generate-insights.php` inside)
4. Set permissions: `api/generate-insights.php` → 644

### Step 3: Configure API Key (10 minutes)

**Option A: Quick Test (Easiest)**
1. Open File Manager → `public_html/api/generate-insights.php`
2. Find line 19: `// $apiKey = 'YOUR_GEMINI_API_KEY_HERE';`
3. Remove `//` and paste your API key:
   ```php
   $apiKey = 'AIzaSy...your-actual-key';
   ```
4. Save file

**Option B: Secure (Recommended for Production)**
1. Create `config.php` OUTSIDE `public_html`:
   ```php
   <?php
   define('GOOGLE_GEMINI_API_KEY', 'AIzaSy...your-key');
   ?>
   ```
2. Edit `generate-insights.php` line 17:
   ```php
   require_once('../../config.php');
   $apiKey = GOOGLE_GEMINI_API_KEY;
   ```
3. Comment out line 22: `// $apiKey = getenv('GOOGLE_GEMINI_API_KEY');`

### Step 4: Test (5 minutes)
1. Visit: `https://your-domain.com`
2. Upload a photo
3. Complete quiz
4. Enter email
5. Click through to success page
6. PDF should download with AI content!

### Step 5: Verify AI Works (5 minutes)

Create `test.html` in `public_html`:
```html
<!DOCTYPE html>
<html><body>
<button onclick="test()">Test AI</button>
<pre id="out"></pre>
<script>
async function test() {
  const r = await fetch('/api/generate-insights.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      section: 'stress',
      quizAnswers: {1:'morning',3:'yes',6:'guardian'},
      archetype: 'The Observant Guardian'
    })
  });
  document.getElementById('out').textContent = JSON.stringify(await r.json(), null, 2);
}
</script>
</body></html>
```

Visit `https://your-domain.com/test.html` and click button.

✅ **Success**: Should show AI-generated text
❌ **Error**: See troubleshooting below

---

## Common Issues & 1-Minute Fixes

### "API key not configured"
**Fix:** Check you saved `generate-insights.php` with your API key

### "404 Not Found"
**Fix:** Verify file is at `public_html/api/generate-insights.php`

### "allow_url_fopen disabled"
**Fix:** Hostinger panel → PHP Options → Enable `allow_url_fopen`

### Still showing fallback content
**Fix:** Open browser DevTools → Network → Check if `generate-insights.php` returns 200

---

## File Locations for Hostinger

```
/ (root)
└── public_html/
    ├── index.html
    ├── test.html (optional)
    └── api/
        └── generate-insights.php

OR with secure config:

/ (root)
├── config.php (outside public_html - secure!)
└── public_html/
    ├── index.html
    └── api/
        └── generate-insights.php
```

---

## What You Get

✅ 12-page personalized PDF reports
✅ AI-enhanced content (stress, ancestry, vitality)
✅ Automatic fallback if AI fails
✅ Client-side generation (fast!)
✅ $0/month (500 reports/day free)
✅ Works on all devices

---

## Next Steps

After basic setup works:
1. ✅ Delete `test.html`
2. ✅ Move API key to secure location (Option B)
3. ✅ Enable SSL in Hostinger (free)
4. ✅ Test on mobile devices
5. ✅ Update Stripe success URL
6. ✅ Monitor usage at https://aistudio.google.com

---

## Need Help?

Read full guide: `HOSTINGER_DEPLOYMENT.md`
Test checklist: `TESTING.md`
General docs: `DEPLOYMENT.md`

---

## 🎉 That's It!

Your system is live and generating AI-powered PDFs!

**Total setup time:** ~30 minutes
**Monthly cost:** $0
**Reports per day:** 500 (free tier)
