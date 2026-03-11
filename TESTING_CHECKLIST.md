# SilentTraits Testing Checklist

## 🧪 Before You Test

### Switch to Test Mode:
- [ ] Go to Stripe Dashboard
- [ ] Toggle "Test mode" in top-right (dashboard turns orange)
- [ ] Create TEST product ($19)
- [ ] Create TEST payment link
- [ ] Copy test link (has `test_` in URL)
- [ ] Update line 160 in index.html with test link
- [ ] Save file

---

## ✅ Test Successful Payment Flow

### Setup:
- [ ] Open `http://localhost:8000` in browser
- [ ] Clear localStorage (F12 → Console → type `localStorage.clear()` → Enter)
- [ ] Refresh page (F5)

### Quiz Flow:
- [ ] Question 1 appears correctly
- [ ] Can answer and auto-advance to next question
- [ ] Progress bar updates
- [ ] Testimonial carousel rotates every 5 seconds
- [ ] Reach question 4 → "Halfway" message appears
- [ ] Complete all 7 questions
- [ ] Transitions to photo upload page

### Photo Upload:
- [ ] "12,847 people discovered" counter shows
- [ ] "Take Photo Now" button works (opens camera)
- [ ] Camera preview shows (mirrored)
- [ ] Gold oval guide shows
- [ ] Can capture photo
- [ ] OR "Upload Photo" works
- [ ] Transitions to scanning page

### Scanning:
- [ ] Photo displays with gold grid overlay
- [ ] Gold laser line animates up and down
- [ ] Progress bar fills over 8 seconds
- [ ] Status messages cycle every 1.5 seconds
- [ ] Stats show: 64 Landmarks, 12 Metrics, 99% Accuracy
- [ ] After 8 seconds → transitions to results

### Results Page:
- [ ] "Analysis Complete" green badge shows
- [ ] Correct archetype title displays (based on quiz Q6)
- [ ] Free preview shows personalized text
- [ ] If answered "yes" to stress (Q3) → stress marker callout shows
- [ ] Three locked sections are blurred
- [ ] Countdown timer ticking down from 15:00
- [ ] Value stack shows $67 → $19 (72% off)
- [ ] FAQ section has 3 questions (expand/collapse works)

### Payment Flow:
- [ ] Click "Get My Complete Analysis Now →"
- [ ] Redirects to Stripe checkout page
- [ ] Page shows "$19.00" and "SilentTraits Complete Analysis"
- [ ] Enter test card: `4242 4242 4242 4242`
- [ ] Expiry: `12/25`
- [ ] CVC: `123`
- [ ] ZIP: `12345`
- [ ] Click "Pay"
- [ ] Redirects back to success page
- [ ] Success page shows green checkmark
- [ ] Shows correct archetype in message
- [ ] "What Happens Next" section displays
- [ ] Share button works (if browser supports)

---

## 🍎 Test Apple Pay (Safari Only)

### On Mac with Safari:
- [ ] Complete flow to payment page
- [ ] Apple Pay button should appear automatically
- [ ] Click Apple Pay
- [ ] Face ID / Touch ID prompt appears
- [ ] Authenticate
- [ ] Payment completes
- [ ] Redirects to success page

### On iPhone Safari:
- [ ] Same flow as above
- [ ] Apple Pay is more prominent on mobile
- [ ] Uses Face ID / Touch ID

**Note:** If Apple Pay doesn't appear, it means:
- Not using Safari browser
- Apple Pay not set up on device
- Not in supported region

---

## 🚫 Test Failed Payment

### Card Declined:
- [ ] Use card: `4000 0000 0000 0002`
- [ ] Click "Pay"
- [ ] Should show error: "Your card was declined"
- [ ] User stays on Stripe page
- [ ] Can try again with valid card

### Insufficient Funds:
- [ ] Use card: `4000 0000 0000 9995`
- [ ] Should show error about insufficient funds

---

## 🚪 Test Exit Intent Popup

- [ ] Get to results page
- [ ] Move mouse cursor to top of browser (like closing tab)
- [ ] Exit intent popup should appear
- [ ] Shows "$16 (save $3!)" offer
- [ ] Click "Claim $16 Discount Now"
- [ ] Should redirect to Stripe (or show demo alert if not configured)
- [ ] Click "No thanks" closes popup
- [ ] Popup should only show once per user

---

## 🔄 Test Progress Saving

### Save & Resume:
- [ ] Start quiz, answer 3 questions
- [ ] Close browser tab
- [ ] Reopen `http://localhost:8000`
- [ ] Should resume at question 4 (where you left off)
- [ ] Complete quiz and upload photo
- [ ] Close browser before scanning finishes
- [ ] Reopen → Should resume at scanning step

### Restart:
- [ ] Click "↺ Restart" button (top-right)
- [ ] Confirm "Start over from beginning?"
- [ ] Should clear all progress
- [ ] Returns to question 1

---

## 📱 Test Mobile Responsiveness

### Mobile Browser (or resize desktop to 375px width):
- [ ] All text is readable (not too small)
- [ ] Buttons are easy to tap (48x48px minimum)
- [ ] Quiz questions don't require scrolling
- [ ] Progress bar visible
- [ ] Photo upload works
- [ ] Camera capture works on mobile
- [ ] Scanning animation smooth
- [ ] Results page readable
- [ ] Payment button easy to tap
- [ ] FAQ expands/collapses properly

---

## 🌐 Test Different Browsers

### Chrome:
- [ ] Full flow works
- [ ] Camera permission works
- [ ] Google Pay shows on payment page (if set up)

### Firefox:
- [ ] Full flow works
- [ ] Camera permission works
- [ ] Regular card form shows

### Safari (Mac/iOS):
- [ ] Full flow works
- [ ] Camera permission works
- [ ] Apple Pay appears automatically

### Edge:
- [ ] Full flow works
- [ ] Camera permission works

---

## 💾 Test LocalStorage Features

### Quiz Answers Saved:
- [ ] Answer 5 questions
- [ ] Open Console (F12)
- [ ] Type: `localStorage.getItem('quizAnswers')`
- [ ] Should show JSON with your answers

### Countdown Timer Persists:
- [ ] Get to results page
- [ ] Note the countdown time (e.g., 14:32)
- [ ] Refresh page
- [ ] Countdown should resume from same time

### Viewer Count Changes:
- [ ] Note the "12,847 people" number
- [ ] Wait 8 seconds
- [ ] Number should increase/decrease slightly
- [ ] Refresh page
- [ ] Should remember the count

---

## 🔐 Test Security Features

### HTTPS/Localhost Required for Camera:
- [ ] Open via `file://` (double-click HTML)
- [ ] Camera might not work (security restriction)
- [ ] Open via `http://localhost:8000`
- [ ] Camera should work

### LocalStorage Security:
- [ ] Open Console (F12)
- [ ] Type: `localStorage.clear()`
- [ ] All progress deleted (quiz resets)
- [ ] This proves data is client-side only

---

## 🎨 Test Visual Polish

### Animations:
- [ ] Quiz questions fade in when changing
- [ ] Buttons scale on hover
- [ ] Laser line animates smoothly
- [ ] Progress bars fill smoothly
- [ ] Exit intent popup fades in
- [ ] Success page elements fade in

### Colors & Branding:
- [ ] Gold accent (#c0a062) used consistently
- [ ] White/slate backgrounds appropriate
- [ ] High contrast text (readable for seniors)
- [ ] Playfair Display font for headings
- [ ] Inter font for body text

### Responsiveness:
- [ ] No horizontal scrolling on mobile
- [ ] All images scale properly
- [ ] No cut-off text
- [ ] Buttons don't overlap

---

## 📊 Test Edge Cases

### No Quiz Answers:
- [ ] Refresh page to question 1
- [ ] Clear localStorage
- [ ] Somehow skip to results (hack URL)
- [ ] Should show default "Observant Guardian"

### No Photo Uploaded:
- [ ] Can't proceed to scanning without photo
- [ ] Photo upload is required step

### Countdown Expires:
- [ ] Wait 15 minutes (or manipulate localStorage)
- [ ] Timer hits 0:00
- [ ] Should stop at 0:00 (not go negative)

### Camera Permission Denied:
- [ ] Click "Take Photo Now"
- [ ] Deny camera permission
- [ ] Should show alert: "Camera access required..."
- [ ] Can still use "Upload Photo" option

---

## 🚀 Go-Live Checklist

### Before Switching to Live Mode:

#### Stripe Account:
- [ ] Stripe account fully activated
- [ ] Business details provided
- [ ] Tax ID added (EIN or SSN)
- [ ] Bank account connected for payouts
- [ ] Identity verified (takes 24-48 hours)

#### Payment Link:
- [ ] Switch to "Live mode" in Stripe
- [ ] Create LIVE product
- [ ] Create LIVE payment link
- [ ] Set success URL to your REAL domain
- [ ] Copy live link (no `test_` in URL)

#### Code Updates:
- [ ] Update line 160 with LIVE payment link
- [ ] Update success URL to real domain
- [ ] Test with real card (your own)
- [ ] Verify money arrives in Stripe dashboard
- [ ] Verify redirect back to success page works

#### Website:
- [ ] Upload to real hosting (Netlify, Vercel, etc.)
- [ ] Update Stripe success URL to match
- [ ] Test on live site
- [ ] Verify HTTPS (required for camera)

#### Legal:
- [ ] Add Privacy Policy page
- [ ] Add Terms of Service page
- [ ] Add disclaimer ("for entertainment purposes")
- [ ] Add support email

#### Analytics:
- [ ] Install Google Analytics
- [ ] Track payment button clicks
- [ ] Track successful purchases
- [ ] Track quiz abandonment

---

## 🐛 Common Issues & Fixes

### "Payment link doesn't work"
- Check you copied full link from Stripe
- Make sure it starts with `https://buy.stripe.com/`
- Check line 160 has no typos

### "Stuck after payment"
- Check success URL in Stripe matches your site
- Must include `?success=true` at the end
- Check for typos in URL

### "Camera doesn't work"
- Must use `http://localhost` or `https://`
- Won't work via `file://` protocol
- Check browser permissions

### "Exit intent doesn't show"
- Already shown once (check localStorage: `hasSeenExitIntent`)
- Clear localStorage to test again
- Must be on results page (step 4)

### "Quiz doesn't restart"
- Click "↺ Restart" button
- Or clear localStorage manually
- Or open in Incognito mode

---

## ✅ Ready to Launch?

If all tests pass:
- ✅ Quiz works smoothly
- ✅ Photo upload/camera works
- ✅ Scanning animation completes
- ✅ Results show correctly
- ✅ Payment processes successfully
- ✅ Success page appears
- ✅ Mobile responsive
- ✅ All browsers work

**You're ready to go live!** 🚀

---

## 📈 Post-Launch Monitoring

### Week 1:
- [ ] Check Stripe dashboard daily
- [ ] Monitor successful payments
- [ ] Check for failed payments (card declines)
- [ ] Read customer support emails
- [ ] Fix any bugs reported

### Week 2:
- [ ] Analyze conversion rates (quiz → payment)
- [ ] Check which questions cause drops
- [ ] A/B test pricing if needed
- [ ] Review FAQ - are people asking same questions?

### Month 1:
- [ ] Calculate total revenue
- [ ] Calculate conversion rate
- [ ] Identify optimization opportunities
- [ ] Consider adding features from NEXT_IMPROVEMENTS.md

---

**Good luck! 🍀**
