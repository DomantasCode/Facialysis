# Testing Your PDF Generation System

## Quick Local Test (Without AI)

The PDF system works locally with fallback content. You can test it right now!

### 1. Open the App Locally

```bash
cd C:\Users\doman\Downloads\facialysis
python -m http.server 8000
```

Then open: http://localhost:8000

### 2. Complete the Flow

1. Upload a photo
2. Complete all 7 quiz questions
3. Enter your email
4. Click "Purchase" (will redirect to Stripe)
5. Complete test payment in Stripe
6. On success page, PDF should auto-download after 2 seconds

### 3. What You'll See

**Without Vercel deployment:**
- PDF will download successfully
- AI sections will use **fallback content** (still professional!)
- All 12 pages will be present
- User photo, email, and quiz data will be personalized

**Progress indicators:**
- "Preparing your photo..." (optimizing image)
- "Analyzing stress markers..." (calls /api/generate-insights - will fail locally)
- "Mapping ancestral lineage..." (calls /api/generate-insights - will fail locally)
- "Calculating vitality score..." (calls /api/generate-insights - will fail locally)
- "Generating your report..." (building PDF)
- "Report downloaded!" (success)

---

## Testing Checklist

### Phase 1: Basic PDF Generation ✓

- [ ] PDF downloads automatically 2 seconds after success page loads
- [ ] PDF filename: `SilentTraits-Report-[timestamp].pdf`
- [ ] PDF opens without errors
- [ ] All 12 pages are present
- [ ] Cover page shows user photo
- [ ] Cover page shows correct archetype name
- [ ] Cover page shows user email
- [ ] Cover page shows current date

### Phase 2: Content Personalization ✓

Test with different quiz answers:

**Test 1: Guardian + Morning + Stressed**
- Q1: morning → Q6: guardian → Q3: yes
- Expected: "Observant Guardian" on cover
- Expected: Stress recommendation in health section

**Test 2: Leader + Evening + Not Stressed**
- Q1: evening → Q6: leader → Q3: no
- Expected: "Natural Leader" on cover
- Expected: Different personality description

**Test 3: Counselor + Family Priority**
- Q5: family → Q6: advisor
- Expected: "Wise Counselor" on cover
- Expected: Family-focused life purpose section

### Phase 3: Image Handling ✓

- [ ] Large images (>2MB) are optimized
- [ ] Optimized images display correctly in PDF
- [ ] Cover page photo is centered and sized properly
- [ ] No image errors in console

### Phase 4: AI Integration (After Deployment) ✓

Only works after deploying to Vercel with Gemini API key:

- [ ] "Analyzing stress markers..." shows AI-generated content (not fallback)
- [ ] "Mapping ancestral lineage..." shows AI-generated content
- [ ] "Calculating vitality score..." shows AI-generated score 70-95
- [ ] Each AI section is unique (not the same fallback text)

### Phase 5: Error Handling ✓

**Test missing data:**
1. Clear localStorage: `localStorage.clear()`
2. Navigate to success page directly
3. Expected: "Validation failed" error message

**Test invalid email:**
1. Set invalid email: `localStorage.setItem('userEmail', 'notanemail')`
2. Try to generate PDF
3. Expected: "Validation failed: Invalid email address"

**Test offline mode:**
1. Disconnect internet
2. Complete purchase flow
3. Expected: PDF still generates with fallback content

### Phase 6: Cross-Browser Testing ✓

- [ ] Chrome (latest) - Windows/Mac
- [ ] Firefox (latest) - Windows/Mac
- [ ] Safari - macOS/iOS
- [ ] Edge (latest) - Windows
- [ ] Mobile Chrome - Android
- [ ] Mobile Safari - iOS

---

## Testing AI Integration (Post-Deployment)

Once deployed to Vercel with Gemini API key:

### 1. Check Edge Function Works

```bash
# Test the Edge Function directly
curl -X POST https://your-vercel-domain.vercel.app/api/generate-insights \
  -H "Content-Type: application/json" \
  -d '{
    "section": "stress",
    "quizAnswers": {"1": "morning", "3": "yes", "6": "guardian"},
    "archetype": "The Observant Guardian"
  }'
```

Expected response:
```json
{
  "content": "Your facial analysis reveals... [AI-generated text]"
}
```

### 2. Verify AI Content is Different

Generate 3 PDFs with different quiz answers:
- Each should have unique AI-generated stress analysis
- Each should have unique ancestral lineage text
- Each should have different vitality scores (70-95 range)

### 3. Check API Usage

Go to: https://aistudio.google.com
- View "Usage" tab
- Verify requests are being logged
- Check remaining free tier quota

---

## Common Issues & Fixes

### Issue: PDF doesn't download
**Fix 1:** Check browser settings allow downloads
**Fix 2:** Open DevTools → Console, look for errors
**Fix 3:** Try different browser

### Issue: Image doesn't appear in PDF
**Fix 1:** Verify image in localStorage: `localStorage.getItem('uploadedImage')`
**Fix 2:** Check image size (should be data:image/... string)
**Fix 3:** Try smaller image file

### Issue: "pdfMake is not defined" error
**Fix:** Check CDN loaded in Network tab, refresh page

### Issue: AI content is always fallback text
**Fix 1:** Verify deployed to Vercel (AI won't work locally)
**Fix 2:** Check environment variable: `vercel env ls`
**Fix 3:** Redeploy: `vercel --prod`

### Issue: "Rate limit exceeded" error
**Fix 1:** You've hit 1500 requests/day limit
**Fix 2:** Wait until next day or upgrade to paid tier
**Fix 3:** System will automatically use fallback content

---

## Debugging Tips

### View localStorage Data
```javascript
// Open browser console on success page
console.log('Quiz Answers:', localStorage.getItem('quizAnswers'));
console.log('Email:', localStorage.getItem('userEmail'));
console.log('Image:', localStorage.getItem('uploadedImage')?.substring(0, 50) + '...');
```

### Test PDF Generation Manually
```javascript
// Open browser console on success page
const quizAnswers = JSON.parse(localStorage.getItem('quizAnswers'));
const userEmail = localStorage.getItem('userEmail');
const uploadedImage = localStorage.getItem('uploadedImage');

// Generate PDF manually
generatePDFReport(quizAnswers, userEmail, uploadedImage);
```

### Monitor Edge Function Calls
```javascript
// Open DevTools → Network tab
// Filter by: generate-insights
// Watch for 3 POST requests (stress, ancestral, longevity)
// Check response status (200 = success)
```

---

## Performance Benchmarks

Expected timing:
- Image optimization: 0.5-1 second
- AI stress analysis: 2-3 seconds
- AI ancestral analysis: 2-3 seconds
- AI longevity analysis: 2-3 seconds
- PDF generation: 1-2 seconds
- **Total: 8-12 seconds**

If generation takes > 15 seconds:
- Check network speed
- Verify Edge Function isn't cold-starting (first request is slower)
- Try smaller image file

---

## Success Criteria

Your PDF generation system is working correctly if:

✅ PDF downloads automatically after payment
✅ All 12 pages are present and formatted correctly
✅ User photo appears on cover page
✅ Archetype name matches quiz answer Q6
✅ Different quiz answers produce different content
✅ Progress indicators update in real-time
✅ System works on mobile devices
✅ PDF file size < 5MB
✅ Generation completes in < 15 seconds

After Vercel deployment:
✅ AI sections show unique content (not fallback)
✅ Each report has different stress/ancestral/longevity text
✅ Vitality scores vary between 70-95
✅ System falls back gracefully if API fails

---

## Ready to Deploy?

Once local testing passes all checks:

1. Read `docs/DEPLOYMENT.md`
2. Get your Gemini API key
3. Deploy to Vercel
4. Test the live version
5. Celebrate! 🎉

You've built a professional PDF generation system with AI enhancement for $0/month!
