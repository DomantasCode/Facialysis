# Facialysis - Application Documentation

Complete technical documentation of the Facialysis facial analysis and personality archetype application.

## Table of Contents
- [Overview](#overview)
- [Architecture](#architecture)
- [User Flow](#user-flow)
- [Technical Stack](#technical-stack)
- [Features](#features)
- [Data Flow](#data-flow)
- [Components](#components)
- [Integrations](#integrations)

---

## Overview

**Facialysis** is a two-part web application consisting of:
1. **Landing Page** - Marketing page to attract and convert visitors
2. **Analysis App** - Interactive quiz, facial analysis, and personality report system

### Purpose
- Collect user personality data through psychological quiz
- Capture facial photos for perceived credibility
- Generate personalized archetype analysis
- Monetize through Stripe payment for full report

### Target Audience
- Age 50-70
- Interested in self-discovery, personality insights
- Willing to pay for personalized analysis

---

## Architecture

### High-Level Structure

```
┌─────────────────────────────────────────────────┐
│           facialysis.com (Root)                 │
│                                                 │
│  Landing Page (React + Vite + TypeScript)      │
│  - Hero section with scanner visualization     │
│  - Features, testimonials, FAQ                 │
│  - CTA: "Reveal My Archetype" → /analysis      │
└─────────────────────────────────────────────────┘
                      │
                      │ Click CTA
                      ▼
┌─────────────────────────────────────────────────┐
│      facialysis.com/analysis (Subdirectory)     │
│                                                 │
│  Analysis App (React 18 + Vanilla JS)          │
│  - 7-question personality quiz                 │
│  - Photo upload with face detection            │
│  - Scanning animation (15s)                    │
│  - Results page (paywall)                      │
│  - Stripe payment integration                  │
│  - Success page with report                    │
└─────────────────────────────────────────────────┘
                      │
                      │ Payment
                      ▼
┌─────────────────────────────────────────────────┐
│              Stripe Checkout                    │
│  - Secure payment processing                   │
│  - Redirects back to success page              │
└─────────────────────────────────────────────────┘
```

### Technology Layers

```
┌──────────────────────────────────────────────────┐
│  Frontend (Client-Side)                          │
│  - React 18/19 (UI components)                   │
│  - Tailwind CSS (styling)                        │
│  - Vanilla JavaScript (app logic)                │
│  - face-api.js (face detection)                  │
│  - localStorage (state persistence)              │
└──────────────────────────────────────────────────┘
                      │
                      ▼
┌──────────────────────────────────────────────────┐
│  Backend (Server-Side) - Optional                │
│  - PHP 8.0+ on Hostinger                         │
│  - Google Gemini API (AI insights)               │
│  - Email delivery (PHP mail())                   │
│  - Purchase logging                              │
└──────────────────────────────────────────────────┘
                      │
                      ▼
┌──────────────────────────────────────────────────┐
│  External Services                                │
│  - Stripe (payments)                             │
│  - Google Analytics (tracking)                   │
│  - Meta Pixel (Facebook ads)                     │
│  - Google Fonts (typography)                     │
│  - face-api.js models (CDN)                      │
└──────────────────────────────────────────────────┘
```

---

## User Flow

### Complete Journey

```
1. User lands on facialysis.com
   ↓
2. Reads landing page content
   ↓
3. Clicks "Reveal My Archetype" button
   ↓
4. Redirected to /analysis
   ↓
5. Completes 7-question quiz
   ├── Questions about energy, perception, stress, etc.
   ├── Progress bar shows completion
   └── Auto-advances to next question
   ↓
6. Photo upload page
   ├── Option A: Take photo with camera
   ├── Option B: Upload from device
   └── Face detection validates photo
   ↓
7. Scanning animation (15 seconds)
   ├── Progress bar 0-100%
   ├── Cycling status messages
   └── Shows email collection popup
   ↓
8. Email collection
   ├── User enters email
   └── Advances to results
   ↓
9. Results page (paywall)
   ├── Shows blurred preview cards
   ├── Personalized archetype teaser
   ├── Countdown timer (15 minutes)
   └── CTA: "Get My Complete Analysis - $19"
   ↓
10. Click payment button
    ├── Redirected to Stripe checkout
    ├── Enter card details
    └── Process payment
    ↓
11. Stripe redirects back with ?success=true
    ↓
12. Success page
    ├── Thank you message
    ├── Personalized archetype revealed
    ├── PDF download (if configured)
    └── Email with report (if configured)
```

### Exit Points

User can exit at:
- Landing page (bounce)
- Quiz (abandonment after question 1-7)
- Photo upload (privacy concerns)
- Results page (price objection)

**Retention strategies:**
- Progress bar (sunk cost)
- Personalization (quiz answers used in results)
- Social proof (testimonials, user counts)
- Urgency (countdown timer)
- Privacy assurance (security badges)

---

## Technical Stack

### Landing Page

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2.3 | UI component library |
| TypeScript | 5.8.2 | Type-safe code |
| Vite | 6.2.0 | Build tool & dev server |
| Tailwind CSS | 3.4+ | Utility-first CSS |
| Lucide React | 0.561.0 | Icon library |

**Build Process:**
```bash
npm run dev    # Development server
npm run build  # Production build → dist/
```

### Analysis App

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18 | Component rendering (via CDN) |
| Babel Standalone | Latest | JSX transformation in browser |
| Tailwind CSS | 3.x | Styling (via CDN) |
| face-api.js | 0.22.2 | Face detection validation |
| pdfmake | 0.2.7 | PDF generation |

**No Build Process** - Runs directly in browser via CDN imports.

### Backend (Optional)

| Technology | Version | Purpose |
|------------|---------|---------|
| PHP | 8.0+ | Server-side logic |
| Google Gemini API | 1.5-flash | AI-generated insights |
| Hostinger | - | Web hosting |

---

## Features

### 1. Landing Page

**Purpose:** Convert visitors to quiz takers

**Key Features:**
- Hero section with animated face scanner visualization
- Feature highlights (3 cards)
- How It Works (4 steps with mobile-friendly centered layout)
- Social proof (testimonials carousel)
- FAQ accordion
- Trust badges (secure, AI-powered, privacy)
- Responsive design (mobile-first)

**Design System:**
- Navy (#1e3a5f, #152a45) - Authority, trust
- Gold (#b8860b, #d4af37) - Premium, value
- Cream (#faf8f5) - Soft, approachable
- Fonts: Playfair Display (serif), Inter (sans)

### 2. Personality Quiz (Step 1)

**Purpose:** Collect psychological data for personalization

**Question Types:**
1. **Easy Yes** - Build momentum (morning/evening energy)
2. **Ego Stroke** - Make user feel special (sensing lies)
3. **Pain Point** - Identify stress/appearance concerns
4. **Scientific Bridge** - Connect to facial features (family traits)
5. **Legacy Concern** - Understand life priorities
6. **Self Perception** - Determine archetype (leader/guardian/advisor)
7. **Commitment** - Prepare for scan (readiness to see truth)

**Features:**
- Progress bar with percentage
- Auto-advance after answer selection
- localStorage persistence (resume if refreshed)
- Smooth transitions between questions
- Mobile-optimized buttons

### 3. Photo Upload (Step 2)

**Purpose:** Collect facial image (adds perceived credibility)

**Upload Methods:**
- **Camera Capture**
  - Requests camera permission
  - Live video preview with face guide overlay
  - Mirror mode (selfie orientation)
  - Capture button creates JPEG blob
- **File Upload**
  - Accepts image/* files
  - FileReader converts to base64

**Face Validation:**
- Uses face-api.js TinyFaceDetector model
- Loaded from CDN: `@vladmandic/face-api`
- Detects single face with 40% confidence threshold
- Resizes image to 640px for faster processing
- Rejects if no face detected
- Shows error message, allows retry

**Technical Details:**
```javascript
// Detection configuration
new faceapi.TinyFaceDetectorOptions({
    inputSize: 128,  // Fast processing
    scoreThreshold: 0.4  // Balanced accuracy
})
```

### 4. Scanning Animation (Step 3)

**Purpose:** Build anticipation, perceived value

**Animation Elements:**
- Horizontal scanning beam (gold glow)
- Progress bar: 0% → 100% over 15 seconds
- Status messages cycle every 1.5 seconds:
  - "Calibrating Facial Geometry..."
  - "Mapping 64 Micro-Landmarks..."
  - "Cross-referencing Ancestral Database..."
  - (11 messages total)
- Email collection popup appears after 15s

**Technical Implementation:**
```javascript
// Progress: 100 increments over 15 seconds
setInterval(() => progress += 1, 150ms)

// Messages: cycle through array
setInterval(() => nextMessage(), 1500ms)

// Complete: show email popup
setTimeout(() => setScanComplete(true), 15000ms)
```

### 5. Results Page (Step 4)

**Purpose:** Paywall - create desire, prompt payment

**Personalization Logic:**
- Uses quiz answer #6 (self-perception) → Archetype
- Uses quiz answer #5 (life priority) → Secondary text
- Dynamically injects user data into templates

**Archetypes:**
| Value | Title | Description Focus |
|-------|-------|-------------------|
| guardian | The Observant Guardian | Protective, sensing danger |
| leader | The Natural Leader | Decision-making, confidence |
| advisor | The Wise Counselor | Reflective, offering guidance |

**Preview Cards (Locked):**
- Stress & Vitality Markers (blurred)
- Ancestral Facial Mapping (blurred)
- Personality Deep-Dive (blurred)
- Longevity & Health Indicators (blurred)

**Urgency Tactics:**
- Countdown timer: 15 minutes (resets if localStorage cleared)
- Price display: $19 (regular) + $67 "value"
- Scarcity messaging
- Social proof (# of analyses completed)

**CTA Button:**
```javascript
onClick={() => window.location.href = STRIPE_PAYMENT_LINK}
```

### 6. Stripe Payment

**Integration Type:** Payment Links (no backend required)

**Current Configuration:**
- **Link:** `https://buy.stripe.com/cNifZhdGg2a81k57uA67S01`
- **Price:** $19 USD one-time
- **Success URL:** `https://facialysis.com/analysis?success=true`

**Payment Flow:**
1. User clicks CTA button
2. Redirected to Stripe-hosted checkout
3. Enters card details on Stripe's secure page
4. Stripe processes payment
5. Stripe redirects back to success URL
6. App detects `?success=true` parameter
7. Shows success page

**Security:**
- No card data touches your server
- PCI compliance handled by Stripe
- SSL/TLS encryption
- Fraud detection built-in

### 7. Success Page (Step 5)

**Purpose:** Confirmation, deliver value, reduce refunds

**Content:**
- Thank you message
- Confirms purchased archetype
- Shows full (unblurred) report preview
- PDF download button (if configured)
- Email delivery message (if configured)

**PDF Generation (Optional):**
- Uses pdfmake library
- 12-page personalized report
- Includes uploaded photo
- AI-generated insights (if Gemini API configured)
- Fallback templates if API fails

---

## Data Flow

### State Management

**Landing Page:**
- No persistent state
- Pure presentational components
- Routing via href links

**Analysis App:**
- Uses React useState hooks
- localStorage for persistence
- No Redux/Context (lightweight)

### localStorage Schema

```javascript
// Current quiz progress
localStorage.setItem('currentStep', '1-5');
localStorage.setItem('currentQuizQuestion', '0-6');

// User data
localStorage.setItem('quizAnswers', JSON.stringify({
    1: 'morning',
    2: 'yes',
    // ... answers for all 7 questions
}));
localStorage.setItem('uploadedImage', 'data:image/jpeg;base64,...');
localStorage.setItem('userEmail', 'user@example.com');

// Timers
localStorage.setItem('countdownEnd', Date.now() + 900000);

// Purchase tracking
localStorage.setItem('hasPurchased', 'true');
localStorage.setItem('purchasePrice', '19');
localStorage.setItem('purchaseTime', Date.now());
```

### API Calls

**Face Detection (Client-Side):**
```javascript
const detection = await faceapi
    .detectSingleFace(canvas, new faceapi.TinyFaceDetectorOptions({
        inputSize: 128,
        scoreThreshold: 0.4
    }));
```

**Google Gemini API (Server-Side, Optional):**
```php
// analysis/api/generate-insights.php
POST https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent
Headers: { 'x-goog-api-key': GEMINI_API_KEY }
Body: { prompt: "Generate personality insights..." }
```

**Email Sending (Server-Side, Optional):**
```php
// analysis/api/send-pdf-email.php
mail($to, $subject, $message, $headers);
```

---

## Components

### Landing Page Components

**File:** `landing/src/components/`

#### Hero.tsx
- Full-screen hero section
- Animated scanner visualization
- Headline, subheadline, CTA
- Floating info cards (Archetype, Vitality)
- Responsive: 90vh on desktop, stacked on mobile

#### Features.tsx
- 3 feature cards (grid layout)
- Icons, titles, descriptions
- Hover effects

#### HowItWorks.tsx
- 4-step process
- Numbered icons
- Vertical on mobile (centered, connecting lines)
- Horizontal grid on desktop

#### Testimonials.tsx
- Customer quotes
- Star ratings
- Profile images
- Carousel (auto-rotate every 5s)

#### FAQ.tsx
- Accordion-style questions
- Expand/collapse animation
- 6-8 common questions

#### FinalCTA.tsx
- Bottom-of-page conversion
- Repeat CTA button
- Urgency messaging

#### Footer.tsx
- Copyright notice
- Minimal design (no links per user request)

### Analysis App Components

**File:** `analysis/js/components/`

#### QuizPage.js
**Props:** `currentQuestion`, `questions`, `onAnswer`

**Responsibilities:**
- Display current question
- Render answer options as buttons
- Show progress bar
- Handle answer selection
- Trigger onAnswer callback

**State:**
- `currentTestimonial` - rotating social proof

#### PhotoUploadPage.js
**Props:** `onImageUpload`, `faceError`, `setFaceError`, `isValidating`

**Responsibilities:**
- Show 2 upload options (camera/file)
- Open camera with permissions
- Display video feed with face guide
- Capture photo from video
- Handle file selection
- Show validation errors
- Display trust badges

**State:**
- `viewerCount` - fake live viewer count
- `showCamera` - camera modal visibility
- `stream` - MediaStream object

#### ScanningPage.js
**Props:** `image`, `statusMessage`, `onEmailSubmit`, `initialEmail`, `scanComplete`, `scanProgress`

**Responsibilities:**
- Display uploaded photo
- Show animated scanning beam
- Render progress bar
- Cycle through status messages
- Show email popup when complete
- Validate email format
- Call onEmailSubmit

**State:**
- `email` - user input

#### ResultsPage.js
**Props:** `image`, `quizAnswers`, `onPayment`

**Responsibilities:**
- Determine archetype from quiz answers
- Render personalized content
- Show locked preview cards
- Display countdown timer
- Render FAQ section
- Show payment CTA
- Handle payment button click

**State:**
- `timeLeft` - countdown milliseconds
- `openFaq` - which FAQ is expanded
- `showStickyCTA` - sticky header visibility

#### SuccessPage.js
**Props:** `quizAnswers`

**Responsibilities:**
- Show thank you message
- Display full archetype reveal
- Show unlocked content
- Trigger PDF generation (if configured)
- Display PDF download button

**State:**
- None (stateless)

#### LockedResultCard.js
**Props:** `icon`, `title`, `description`, `isLocked`

**Responsibilities:**
- Render preview card
- Show lock icon if locked
- Blur content if locked
- Pulse animation

**State:**
- None (stateless)

### Component Communication

```
FacialysisApp (Parent - app.js)
├── Manages global state
│   - currentStep
│   - uploadedImage
│   - quizAnswers
│   - userEmail
│   - scanProgress
│   - scanComplete
│
├── QuizPage
│   └── onAnswer() → updates quizAnswers, advances step
│
├── PhotoUploadPage
│   └── onImageUpload() → validates face, saves image, advances step
│
├── ScanningPage
│   └── onEmailSubmit() → saves email, advances step
│
├── ResultsPage
│   └── onPayment() → redirects to Stripe
│
└── SuccessPage
    └── (display only)
```

---

## Integrations

### 1. Stripe Payment Links

**Type:** Redirect-based (no SDK required)

**Configuration:**
```javascript
const STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/cNifZhdGg2a81k57uA67S01';

const handlePayment = () => {
    localStorage.setItem('purchasePrice', '19');
    localStorage.setItem('purchaseTime', Date.now());
    window.location.href = STRIPE_PAYMENT_LINK;
};
```

**Success Detection:**
```javascript
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('success') === 'true') {
    localStorage.setItem('hasPurchased', 'true');
    setCurrentStep(5); // Success page
}
```

### 2. Google Analytics

**Configuration:** `analysis/index.html` lines 37-44

```javascript
gtag('js', new Date());
gtag('config', 'G-CETLZB9721');
```

**Automatically tracks:**
- Page views
- User sessions
- Traffic sources
- Device types

### 3. Meta Pixel (Facebook)

**Configuration:** `analysis/index.html` lines 46-62

```javascript
fbq('init', '845580108332866');
fbq('track', 'PageView');
```

**Track custom events:**
```javascript
// Quiz completion
fbq('track', 'CompleteRegistration');

// Purchase
fbq('track', 'Purchase', { value: 19.00, currency: 'USD' });
```

### 4. face-api.js

**CDN:** `https://cdn.jsdelivr.net/npm/face-api.js@0.22.2`

**Model Loading:**
```javascript
const MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model';
await Promise.all([
    faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
    faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL)
]);
```

**Performance:**
- TinyFaceDetector: ~50ms per image
- Lightweight: 400KB models
- Runs client-side (no server needed)

### 5. Google Gemini API (Optional)

**Configuration:** `analysis/api/generate-insights.php`

**Purpose:** Generate AI-powered personality insights for PDF

**Prompt Template:**
```
You are an expert in facial morphology and personality psychology.
Based on this quiz data: [answers]
And archetype: [type]
Generate insights for: [section - stress/ancestry/longevity]
```

**Fallback:** Template-based content if API fails

---

## Performance

### Landing Page Metrics

**Build Output:**
- HTML: 3KB (gzipped)
- JavaScript: 238KB → 71.71KB (gzipped)
- Total: ~75KB

**Load Time:**
- First Contentful Paint: <1.5s
- Time to Interactive: <3s

**Optimization:**
- Code splitting by component
- Tree shaking (Vite)
- Minification
- Gzip compression

### Analysis App Metrics

**Dependencies:**
- React: ~40KB (CDN)
- Babel: ~100KB (CDN)
- face-api.js: ~400KB (CDN + models)
- pdfmake: ~200KB (CDN)

**Total:** ~740KB (first load, then cached)

**Optimization:**
- CDN caching (browser cache)
- LocalStorage for state (no server calls)
- Lazy load face-api.js models
- Debounce validation

---

## Security

### Client-Side

**Implemented:**
- No sensitive data in client code
- Face detection runs locally (privacy)
- HTTPS enforced (SSL certificate)
- Input sanitization (email validation)
- No API keys in JavaScript

**Risks:**
- Quiz answers visible in localStorage
- Uploaded images in base64 (can be large)

**Mitigations:**
- No PII collected except email
- Images not uploaded to server (unless PDF email)
- Clear localStorage after purchase (optional)

### Server-Side (PHP)

**Implemented:**
- API key as environment variable
- CORS headers configured
- File upload limits
- Error logging

**Best Practices:**
- Keep PHP updated (8.0+)
- Validate all inputs
- Rate limiting on API endpoints
- Secure email headers

---

## Browser Compatibility

**Supported:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Required Features:**
- ES6+ JavaScript
- localStorage
- Fetch API
- Camera API (getUserMedia)
- FileReader API

**Mobile:**
- iOS Safari 14+
- Android Chrome 90+
- Responsive design (mobile-first)

---

## Monitoring & Analytics

### Track These Metrics

**Acquisition:**
- Landing page visitors (Google Analytics)
- Traffic sources (organic, ads, social)
- Bounce rate on landing

**Activation:**
- CTA click rate (landing → /analysis)
- Quiz start rate
- Quiz completion rate (7/7 questions)

**Engagement:**
- Photo upload rate
- Average time on scanning page
- Email submission rate

**Revenue:**
- Results page views
- Payment button clicks
- Successful purchases (Stripe dashboard)
- Refund rate

**Retention:**
- Repeat visitors (rare for this funnel)
- Email list growth

### Conversion Funnel

```
Landing Page View: 1000 visitors
    ↓ 40% click CTA
Quiz Start: 400 visitors
    ↓ 70% complete quiz
Quiz Complete: 280 visitors
    ↓ 85% upload photo
Photo Upload: 238 visitors
    ↓ 95% provide email
Email Submit: 226 visitors
    ↓ 15% purchase
Successful Purchase: 34 customers

Overall Conversion: 3.4%
```

**Optimize:**
- Landing CTA click rate (test copy)
- Quiz completion (reduce # questions?)
- Photo upload (reduce friction)
- Purchase rate (test price points)

---

## Maintenance

### Regular Tasks

**Weekly:**
- Check error logs (Hostinger)
- Monitor Stripe payments
- Review analytics data

**Monthly:**
- Backup all files
- Review API usage (Gemini)
- Update analytics goals
- A/B test landing page

**Quarterly:**
- Update dependencies (npm audit)
- Review and optimize images
- Test on new browser versions
- Survey customer feedback

### Updating Content

**Quiz Questions:** Edit `analysis/js/app.js`
**Landing Copy:** Edit `landing/src/components/*.tsx`, rebuild
**Pricing:** Create new Stripe link, update code
**Colors/Branding:** Edit CSS files, rebuild if landing

---

## Troubleshooting

See DEPLOY_TO_HOSTINGER.md for deployment issues.
See DEVELOPER_GUIDE.md for customization issues.

---

## Future Enhancements

**Potential Features:**
- User accounts (save reports)
- Multiple archetype variants
- Share results on social media
- Referral program
- Subscription model (monthly insights)
- Mobile app (React Native)
- More quiz questions (deeper analysis)
- Video testimonials
- Live chat support

**Technical Improvements:**
- Backend API (Node.js/Python)
- Database (PostgreSQL)
- Automated email sequences
- Webhook integration (Stripe → fulfillment)
- Advanced analytics (Mixpanel, Amplitude)
- A/B testing platform (Optimizely)

---

## Credits

**Technologies Used:**
- React - UI library
- Tailwind CSS - Styling framework
- Vite - Build tool
- face-api.js - Face detection
- pdfmake - PDF generation
- Stripe - Payment processing
- Google Fonts - Typography
- Unsplash - Stock images

**Hosting:**
- Hostinger - Web hosting
- Cloudflare - CDN (optional)

**APIs:**
- Google Gemini - AI insights (optional)
- Google Analytics - Tracking
- Meta Pixel - Ad tracking

---

**Last Updated:** 2025-12-15
**Version:** 1.0.0
**App Name:** Facialysis
**Domain:** facialysis.com
