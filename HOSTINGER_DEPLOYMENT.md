# Deploy SilentTraits PDF Generation to Hostinger

## Files Ready for Hostinger ✅

Your PDF system is now configured for Hostinger deployment!

### What Changed:
- ✅ Created PHP backend (`api/generate-insights.php`) instead of Vercel Edge Function
- ✅ Works on any PHP hosting (Hostinger, cPanel, etc.)
- ✅ Same features: 12-page PDF, AI integration, $0 cost

---

## Deployment Steps

### 1. Get Your Google Gemini API Key

1. Go to: https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy your API key (starts with `AIza...`)
5. **Save it somewhere safe!**

### 2. Upload Files to Hostinger

#### Via File Manager:

1. Log into Hostinger control panel
2. Go to **File Manager**
3. Navigate to `public_html` (or your domain's root folder)
4. Upload these files:
   ```
   index.html
   .htaccess (IMPORTANT for routing)
   api/generate-insights.php
   vercel.json (optional, not used by Hostinger)
   ```

#### Via FTP:

1. Use FileZilla or your FTP client
2. Connect to your Hostinger FTP:
   - Host: your-domain.com
   - Username: (from Hostinger panel)
   - Password: (from Hostinger panel)
3. Upload files to `public_html/`

### 3. Set Up API Key (IMPORTANT - Security!)

You have 3 options to securely store your Gemini API key:

#### Option A: Environment Variable (Most Secure)

1. In Hostinger control panel, go to **Advanced → PHP Configuration**
2. Look for "PHP Options" or "Environment Variables"
3. Add: `GOOGLE_GEMINI_API_KEY=YOUR_API_KEY_HERE`
4. Save changes
5. Restart PHP (if needed)

#### Option B: PHP Config File (Secure)

1. Create a file outside `public_html` called `config.php`:
   ```php
   <?php
   define('GOOGLE_GEMINI_API_KEY', 'YOUR_API_KEY_HERE');
   ?>
   ```

2. Update `api/generate-insights.php` line 17 to:
   ```php
   require_once('../config.php');
   $apiKey = GOOGLE_GEMINI_API_KEY;
   ```

3. Upload `config.php` to the parent directory of `public_html`

#### Option C: Direct in PHP File (Quick Test Only!)

**⚠️ NOT RECOMMENDED FOR PRODUCTION**

Edit `api/generate-insights.php` line 19:
```php
$apiKey = 'YOUR_ACTUAL_API_KEY_HERE';
```

### 4. Test the Installation

#### Test 1: Check PHP File Access

Visit: `https://your-domain.com/api/generate-insights.php`

You should see:
```json
{"error":"Method not allowed"}
```
✅ This is correct! It means PHP is working.

#### Test 2: Test API Call

Create a test file `test-api.html` in `public_html`:

```html
<!DOCTYPE html>
<html>
<head>
    <title>Test Gemini API</title>
</head>
<body>
    <h1>Testing Gemini API</h1>
    <button onclick="testAPI()">Test API Call</button>
    <pre id="result"></pre>

    <script>
    async function testAPI() {
        const result = document.getElementById('result');
        result.textContent = 'Testing...';

        try {
            const response = await fetch('/api/generate-insights.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    section: 'stress',
                    quizAnswers: {1: 'morning', 3: 'yes', 6: 'guardian'},
                    archetype: 'The Observant Guardian'
                })
            });

            const data = await response.json();
            result.textContent = JSON.stringify(data, null, 2);
        } catch (error) {
            result.textContent = 'Error: ' + error.message;
        }
    }
    </script>
</body>
</html>
```

Visit: `https://your-domain.com/test-api.html`
Click "Test API Call"

✅ Success looks like:
```json
{
  "content": "Your facial analysis reveals..."
}
```

❌ Error looks like:
```json
{
  "error": "API key not configured"
}
```

### 5. Update Stripe Webhook

Update your Stripe payment success URL to:
```
https://your-domain.com/
```

Or if in a subdirectory:
```
https://your-domain.com/silenttraits/
```

### 6. Test Complete Flow

1. Go to your live site
2. Upload a photo
3. Complete the quiz
4. Enter email
5. Make a test Stripe payment
6. On success page, watch for:
   - "Preparing your photo..."
   - "Analyzing stress markers..."
   - "Mapping ancestral lineage..."
   - "Calculating vitality score..."
   - "Generating your report..."
   - PDF auto-downloads!

---

## File Structure on Hostinger

```
public_html/
├── index.html              # Main app
├── api/
│   └── generate-insights.php  # PHP backend for AI
├── test-api.html           # API test page (optional)
└── (other files...)

OR if you have it, store config outside public_html:
/
├── config.php              # API key (secure location)
└── public_html/
    ├── index.html
    └── api/
        └── generate-insights.php
```

---

## Troubleshooting

### Issue: "API key not configured"

**Cause:** PHP can't find your Gemini API key

**Fix:**
1. Check environment variable is set correctly
2. Or try Option B (config.php file)
3. Or temporarily hardcode in PHP file for testing

### Issue: "Failed to call Gemini API"

**Cause:** PHP can't reach Google's API

**Fix:**
1. Check Hostinger firewall allows outbound HTTPS
2. Verify `allow_url_fopen` is enabled:
   - Create `phpinfo.php`: `<?php phpinfo(); ?>`
   - Visit `your-domain.com/phpinfo.php`
   - Search for `allow_url_fopen` - should be `On`
3. If off, contact Hostinger support to enable it

### Issue: "404 Not Found" when calling /api/generate-insights.php

**Cause:** File not uploaded or wrong location

**Fix:**
1. Verify file exists at: `public_html/api/generate-insights.php`
2. Check file permissions: should be 644 or 755
3. Ensure folder structure: `api/` folder must exist

### Issue: PDF shows fallback content instead of AI

**Cause:** API calls failing silently

**Fix:**
1. Open browser DevTools → Network tab
2. Look for `generate-insights.php` requests
3. Check response status (should be 200)
4. If 500 error, check PHP error logs in Hostinger panel

### Issue: CORS errors in browser console

**Cause:** Cross-origin request blocked

**Fix:**
Add to top of `generate-insights.php`:
```php
header('Access-Control-Allow-Origin: https://your-domain.com');
```

### Issue: "Maximum execution time exceeded"

**Cause:** PHP timeout before AI responds

**Fix:**
Add to `generate-insights.php` after `<?php`:
```php
set_time_limit(60); // 60 seconds
```

---

## PHP Requirements

Your Hostinger plan needs:
- ✅ PHP 7.4 or higher (8.0+ recommended)
- ✅ `allow_url_fopen` enabled
- ✅ JSON extension (usually enabled by default)
- ✅ cURL extension (optional, for better performance)

Check in Hostinger: **Advanced → Select PHP Version**

---

## Security Best Practices

### ✅ DO:
- Store API key in environment variable or config file outside `public_html`
- Use HTTPS for your domain (Hostinger provides free SSL)
- Delete `test-api.html` after testing
- Monitor API usage at https://aistudio.google.com

### ❌ DON'T:
- Hardcode API key in files inside `public_html`
- Commit API key to Git repositories
- Share API key in emails or chat
- Use HTTP (always use HTTPS)

---

## Cost & Limits (Same as Vercel!)

- **Free Tier:** 1500 Gemini API requests/day
- **500 PDF reports/day** (3 AI calls each)
- **$0/month** within free tier
- **Automatic fallback** if rate limit hit

---

## Performance Optimization

### Enable PHP OPcache:

In Hostinger control panel:
1. Go to **PHP Configuration**
2. Enable **OPcache**
3. Save changes

This caches PHP files for faster response times.

### Add Rate Limiting (Optional):

To prevent abuse, add to `generate-insights.php`:

```php
// Simple rate limiting by IP
$ip = $_SERVER['REMOTE_ADDR'];
$cacheFile = sys_get_temp_dir() . '/rate_limit_' . md5($ip);

if (file_exists($cacheFile)) {
    $lastRequest = filemtime($cacheFile);
    if (time() - $lastRequest < 2) { // 2 seconds between requests
        http_response_code(429);
        echo json_encode(['error' => 'Too many requests']);
        exit();
    }
}

touch($cacheFile);
```

---

## Monitoring & Maintenance

### Check PHP Error Logs:

1. Hostinger control panel → **Advanced**
2. Click **Error Logs**
3. Look for errors from `generate-insights.php`

### Monitor API Usage:

1. Go to: https://aistudio.google.com
2. Click **"View usage"**
3. Track daily request count
4. Set up alerts if approaching 1500/day

### Backup Regularly:

1. Hostinger provides automatic backups
2. Or manually download files via FTP weekly
3. Save database if you add user accounts later

---

## Success Checklist

- [ ] Files uploaded to Hostinger
- [ ] PHP 7.4+ selected in control panel
- [ ] Gemini API key configured securely
- [ ] Test API call returns AI-generated content
- [ ] Complete purchase flow works end-to-end
- [ ] PDF downloads with AI sections (not fallback)
- [ ] SSL certificate active (HTTPS)
- [ ] Test on mobile devices
- [ ] Delete test-api.html after testing

---

## Next Steps After Deployment

1. **Monitor First Week:**
   - Check error logs daily
   - Verify PDF downloads working
   - Monitor API usage

2. **Optimize:**
   - Enable PHP OPcache
   - Add rate limiting if needed
   - Compress images further if PDFs > 5MB

3. **Scale:**
   - If you hit 500 reports/day, consider:
     - Upgrading to Gemini paid tier (~$0.001/report)
     - Caching common AI responses
     - Using template-only mode for some users

---

## Support Resources

- **Hostinger Support:** Live chat in control panel
- **PHP Documentation:** https://www.php.net/docs.php
- **Gemini API Docs:** https://ai.google.dev/docs
- **Test API Key:** https://aistudio.google.com

---

## 🎉 You're Ready!

Your PDF generation system is now Hostinger-compatible:
- ✅ PHP backend for secure API calls
- ✅ 12-page personalized PDFs
- ✅ Google Gemini AI integration
- ✅ $0/month (free tier)
- ✅ 500 reports/day capacity

Upload, configure your API key, and start generating reports!
