# Facialysis - Developer Customization Guide

Complete guide for developers to customize and modify the Facialysis app.

## Table of Contents
- [Changing the Stripe Payment Link](#changing-the-stripe-payment-link)
- [Customizing Branding & Colors](#customizing-branding--colors)
- [Modifying Quiz Questions](#modifying-quiz-questions)
- [Editing Landing Page Content](#editing-landing-page-content)
- [Configuring Analytics](#configuring-analytics)
- [Adding New Features](#adding-new-features)
- [Local Development Setup](#local-development-setup)

---

## Changing the Stripe Payment Link

### Quick Change (Production)

**Location:** `analysis/js/app.js`
**Line:** 43

```javascript
// CURRENT (your production link):
const STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/cNifZhdGg2a81k57uA67S01';

// TO CHANGE: Replace with your new Stripe Payment Link
const STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/YOUR_NEW_LINK_HERE';
```

### Steps to Get a New Stripe Payment Link

1. **Log into Stripe Dashboard**
   - Go to https://dashboard.stripe.com
   - Switch to **Live Mode** (toggle in top right)

2. **Create a Product**
   - Click **"Products"** in left sidebar
   - Click **"+ Add product"**
   - Fill in:
     - **Name:** Facialysis Complete Analysis
     - **Description:** Personality archetype, stress report, ancestral mapping, vitality score & PDF report
     - **Price:** $19.00 USD (or your desired price)
     - **Billing:** One-time
   - Click **"Save product"**

3. **Create Payment Link**
   - In your product, click **"Create payment link"**
   - Configure:
     - **After payment:** Show a confirmation page
     - **Success URL:** `https://facialysis.com/analysis?success=true`
     - **Cancel URL:** `https://facialysis.com/analysis`
   - Click **"Create link"**

4. **Copy the Payment Link**
   - Copy the link (e.g., `https://buy.stripe.com/abcd1234...`)

5. **Update Code**
   - Edit `analysis/js/app.js` line 43
   - Paste your new link
   - Save file
   - Re-upload to Hostinger (overwrite old file)

6. **Test**
   - Visit your site
   - Complete quiz and click payment button
   - Should redirect to new Stripe checkout
   - Use test card: 4242 4242 4242 4242

### Different Prices for Different Scenarios

You can create multiple payment links:

```javascript
// In analysis/js/app.js

// Regular price ($19)
const STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/regular_price_link';

// Discount price ($16) - for exit intent popup
const STRIPE_PAYMENT_LINK_DISCOUNT = 'https://buy.stripe.com/discount_price_link';

// Then modify handlePayment function:
const handlePayment = (discountPrice = null) => {
    const link = discountPrice ? STRIPE_PAYMENT_LINK_DISCOUNT : STRIPE_PAYMENT_LINK;
    window.location.href = link;
};
```

### Testing vs Production Links

**Test Mode Links:**
- Start with: `https://buy.stripe.com/test_...`
- Use test cards: 4242 4242 4242 4242
- No real money charged

**Production Links:**
- Start with: `https://buy.stripe.com/...` (no "test_")
- Real cards only
- Real money charged

**To switch from test to production:**
1. Stripe Dashboard → Toggle "Live Mode"
2. Create new product & payment link in Live Mode
3. Update code with new (non-test) link
4. Remove test cards from documentation

---

## Customizing Branding & Colors

### Color Scheme

**Location:** Multiple files use CSS custom properties

#### Landing Page Colors

Edit `landing/src/index.css` (then rebuild):

```css
/* Current colors: */
--navy-900: #152a45;
--navy-800: #1e3a5f;
--gold-400: #d4af37;
--gold-500: #b8860b;
--cream: #faf8f5;

/* Change to your brand colors: */
--navy-900: #YOUR_DARK_COLOR;
--navy-800: #YOUR_MEDIUM_COLOR;
--gold-400: #YOUR_ACCENT_LIGHT;
--gold-500: #YOUR_ACCENT_DARK;
--cream: #YOUR_BACKGROUND;
```

After editing, rebuild:
```bash
cd landing
npm run build
```

Then copy `landing/dist/` contents to root.

#### Analysis App Colors

Edit `analysis/css/styles.css`:

```css
:root {
    --navy: #1e3a5f;
    --gold: #b8860b;
    --cream: #faf8f5;
    --text-primary: #152a45;
    --text-secondary: #6b7280;
}
```

Change these hex values to your brand colors.

### Logo & Favicon

**Replace Favicon:**
1. Create new `favicon.svg` (64x64px recommended)
2. Replace file at root: `favicon.svg`
3. Update references in:
   - `index.html` (line 77-78)
   - `analysis/index.html` (line 9-10)

**Add Logo to Landing:**
Edit `landing/src/components/Hero.tsx`:

```tsx
// Add logo before or instead of text
<img src="/logo.svg" alt="Facialysis" className="h-12 md:h-16" />
```

### Fonts

**Current fonts:**
- Headings: Playfair Display (serif)
- Body: Inter (sans-serif)

**To change:**

1. **Landing page** - Edit `landing/index.html` line 10:
```html
<!-- Replace with your Google Fonts link -->
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;600;700&display=swap" rel="stylesheet">
```

2. **Update Tailwind config** in `landing/index.html` lines 27-30:
```javascript
fontFamily: {
  serif: ['"Your Serif Font"', 'serif'],
  sans: ['"Your Sans Font"', 'sans-serif'],
}
```

3. **Analysis app** - Edit `analysis/index.html` line 18

---

## Modifying Quiz Questions

**Location:** `analysis/js/app.js`
**Lines:** 83-155

### Current Question Structure

```javascript
const quizQuestions = [
    {
        id: 1,
        type: "easy_yes",
        question: "Do you feel like you have more energy in the morning or the evening?",
        options: [
            { value: "morning", label: "Morning person" },
            { value: "evening", label: "Evening person" }
        ]
    },
    // ... more questions
];
```

### Add a New Question

```javascript
// Add to quizQuestions array:
{
    id: 8, // Increment the ID
    type: "personality", // Your categorization
    question: "What's your preferred way to spend a weekend?",
    subtext: "Choose what resonates most", // Optional
    options: [
        { value: "social", label: "Socializing with friends" },
        { value: "solo", label: "Solo activities" },
        { value: "family", label: "Quality time with family" }
    ]
}
```

### Remove a Question

Simply delete the question object from the array. Make sure to:
1. Update remaining IDs sequentially
2. Update question count display if hardcoded
3. Test that quiz still completes

### Change Answer Options

Edit the `options` array:

```javascript
options: [
    { value: "option1", label: "Display text for option 1" },
    { value: "option2", label: "Display text for option 2" },
    { value: "option3", label: "Display text for option 3" }
]
```

**Important:** The `value` is used in logic, `label` is displayed to user.

### Customize Results Based on Answers

Results page personalizes content based on quiz answers.

**Location:** `analysis/js/components/ResultsPage.js`
**Lines:** 44-78

```javascript
// Current mapping uses answer to question #6 (self-perception):
const archetypes = {
    guardian: {
        title: "The Observant Guardian",
        description: "Your eye-to-brow distance..."
    },
    leader: {
        title: "The Natural Leader",
        description: "Your facial bone structure..."
    },
    advisor: {
        title: "The Wise Counselor",
        description: "Your eye shape..."
    }
};

// Add your own archetypes:
const archetypes = {
    your_value: {
        title: "Your Archetype Name",
        description: "Your personalized description..."
    }
};

// Map to quiz answer:
const selectedArchetype = archetypes[quizAnswers[6]] || archetypes.guardian;
```

---

## Editing Landing Page Content

### Headline & Tagline

**Location:** `landing/src/components/Hero.tsx`
**Lines:** 31-38

```tsx
// Current headline:
<h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-medium text-navy-900 leading-[1.05] tracking-tight">
  Decode the Unique Story <br />
  <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-navy-800 via-gold-600 to-navy-900 pb-2">
    Written on Your Face
  </span>
</h1>

// Current subheadline:
<p className="text-base md:text-lg lg:text-xl text-navy-900/70 max-w-xl leading-relaxed font-light">
  Your features are more than just a reflection—they are a biological map of your ancestry, personality, and potential.
</p>
```

Change the text between the tags to your desired copy.

### Call-to-Action Button

**Location:** `landing/src/components/Hero.tsx`
**Line:** 41-48

```tsx
// Current CTA:
<a href="/analysis" className="...">
  <span className="relative z-10 flex items-center justify-center gap-3">
    Reveal My Archetype
    <ArrowRight className="w-4 h-4..." />
  </span>
</a>

// Change text:
Reveal My Archetype → Your New CTA Text

// Change destination:
href="/analysis" → href="/your-page"
```

### Features Section

**Location:** `landing/src/components/Features.tsx`

Edit feature cards (title, description, icons).

### Testimonials

**Location:** `landing/src/components/Testimonials.tsx`
**Lines:** Look for testimonials array

```tsx
const testimonials = [
  {
    quote: "Your testimonial text here",
    author: "Customer Name",
    role: "Title or age",
    image: "https://images.unsplash.com/photo-..."
  },
  // Add more...
];
```

### FAQ

**Location:** `landing/src/components/FAQ.tsx`

```tsx
const faqs = [
  {
    question: "Your question?",
    answer: "Your answer."
  },
  // Add more...
];
```

### After Editing Landing Page

Rebuild and deploy:

```bash
cd landing
npm run build
```

Then copy:
- `landing/dist/index.html` → root `index.html`
- `landing/dist/assets/` → root `assets/`

Upload to Hostinger.

---

## Configuring Analytics

### Google Analytics

**Current ID:** `G-CETLZB9721`

**To use your own:**

1. Create Google Analytics account: https://analytics.google.com
2. Set up a new property for facialysis.com
3. Copy your Measurement ID (format: G-XXXXXXXXXX)
4. Edit `analysis/index.html` line 43:
   ```javascript
   gtag('config', 'YOUR_GA_ID_HERE');
   ```

### Meta Pixel (Facebook)

**Current ID:** `845580108332866`

**To use your own:**

1. Go to https://business.facebook.com/events_manager
2. Create a new Pixel
3. Copy your Pixel ID
4. Edit `analysis/index.html` line 56:
   ```javascript
   fbq('init', 'YOUR_PIXEL_ID_HERE');
   ```

### Add Google Tag Manager (Optional)

Add to `analysis/index.html` in `<head>`:

```html
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-XXXXXXX');</script>
<!-- End Google Tag Manager -->
```

Replace `GTM-XXXXXXX` with your container ID.

---

## Adding New Features

### Add a New Page to Analysis App

1. **Create component file:**
   Create `analysis/js/components/YourPage.js`:

```javascript
function YourPage({ someProp }) {
    return (
        <div className="min-h-screen">
            <h1>Your New Page</h1>
            <p>Content here</p>
        </div>
    );
}
```

2. **Load in index.html:**
   Edit `analysis/index.html`, add before app.js:

```html
<script type="text/babel" src="js/components/YourPage.js"></script>
```

3. **Add to app routing:**
   Edit `analysis/js/app.js`:

```javascript
// Add state for new step:
const [currentStep, setCurrentStep] = useState(1);

// In return statement:
return (
    <div className="min-h-screen">
        {currentStep === 1 && <QuizPage ... />}
        {currentStep === 2 && <PhotoUploadPage ... />}
        {currentStep === 6 && <YourPage someProp={value} />}
    </div>
);
```

### Add Email Collection Earlier

Current: Email collected after scanning

To move to after quiz:

Edit `analysis/js/app.js`:

```javascript
// In handleQuizAnswer function, change:
if (currentQuizQuestion < quizQuestions.length - 1) {
    // advance to next question
} else {
    // Instead of going to step 2 (photo), go to email collection
    setCurrentStep(6); // Your email collection step
}
```

### Add Exit Intent Popup

Already disabled in code. To re-enable:

Edit `analysis/js/app.js` line 364:

```javascript
// Currently:
{/* Exit intent popup - DISABLED */}

// Change to:
<ExitIntentPopup onPayment={handlePayment} />
```

Then create the ExitIntentPopup component.

### Modify Scanning Duration

**Location:** `analysis/js/app.js`
**Line:** 292

```javascript
// Current: 15 seconds
const scanTimer = setTimeout(() => {
    setScanComplete(true);
}, 15000); // Change to desired milliseconds

// Example: 10 seconds
}, 10000);

// Example: 20 seconds
}, 20000);
```

Also update progress counter at line 313:
```javascript
}, 150); // 150ms * 100 = 15 seconds
// For 10 seconds: 100ms
// For 20 seconds: 200ms
```

---

## Local Development Setup

### Prerequisites

Install:
- Node.js 18+ (https://nodejs.org)
- Git (optional)
- Code editor (VS Code recommended)

### Set Up Landing Page Development

```bash
# Navigate to landing folder
cd landing

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit http://localhost:5173 to see landing page.

**Make changes:**
- Edit files in `landing/src/`
- Changes auto-reload in browser
- When done: `npm run build`

### Test Analysis App Locally

**Option 1: Simple HTTP Server (Python)**

```bash
# In facialysis root directory
python -m http.server 8000
```

Visit:
- Landing: http://localhost:8000
- Analysis: http://localhost:8000/analysis

**Option 2: Live Server (VS Code)**

1. Install "Live Server" extension in VS Code
2. Right-click `index.html` → "Open with Live Server"

### Test Before Deploying

1. **Run local server**
2. **Test all flows:**
   - Landing page loads
   - Quiz completes
   - Photo upload works
   - Scanning completes
   - Results show
   - Payment button works (will go to live Stripe)
3. **Check browser console** for errors (F12)
4. **Test on mobile** (Chrome DevTools device mode)

---

## Code Structure Overview

```
facialysis/
├── index.html                      # Landing page (built from landing/dist)
├── assets/                         # Landing page JavaScript bundle
│
├── analysis/                       # Quiz & Analysis App
│   ├── index.html                 # App entry point
│   ├── css/styles.css             # Styles & CSS variables
│   ├── js/
│   │   ├── app.js                 # Main app logic & state management
│   │   ├── config.js              # Configuration constants
│   │   ├── utils.js               # Utility functions
│   │   ├── components/            # React components (one per step)
│   │   │   ├── QuizPage.js       # Step 1: Quiz
│   │   │   ├── PhotoUploadPage.js # Step 2: Photo upload
│   │   │   ├── ScanningPage.js   # Step 3: Scanning animation
│   │   │   ├── ResultsPage.js    # Step 4: Results & paywall
│   │   │   ├── SuccessPage.js    # Step 5: Post-purchase
│   │   │   └── LockedResultCard.js # Reusable preview card
│   │   └── pdf/
│   │       └── pdfGenerator.js    # PDF creation logic
│   └── api/                        # PHP backend
│       ├── generate-insights.php   # AI-generated content
│       ├── send-pdf-email.php     # Email delivery
│       └── log-purchase.php       # Purchase logging
│
└── landing/                        # Landing page source (React + Vite)
    ├── src/                       # Source code
    │   ├── App.tsx               # Main landing app
    │   ├── components/           # Landing page components
    │   │   ├── Hero.tsx
    │   │   ├── Features.tsx
    │   │   ├── HowItWorks.tsx
    │   │   ├── Testimonials.tsx
    │   │   ├── FAQ.tsx
    │   │   ├── FinalCTA.tsx
    │   │   └── Footer.tsx
    │   └── index.css            # Tailwind styles
    ├── dist/                    # Built output → copy to root
    ├── package.json
    └── vite.config.ts
```

---

## Best Practices

### Before Making Changes

1. **Backup current files** (download from Hostinger)
2. **Test locally first** (use local server)
3. **Use version control** (optional: Git)
4. **Document your changes** (add comments in code)

### After Making Changes

1. **Test locally** thoroughly
2. **Check browser console** for errors
3. **Test on mobile** (real device or DevTools)
4. **Upload to Hostinger** (overwrite old files)
5. **Test live site** immediately
6. **Clear browser cache** when testing (Ctrl+Shift+R)

### Common Mistakes to Avoid

- ❌ Changing production Stripe link without testing
- ❌ Editing live files directly (test locally first)
- ❌ Forgetting to rebuild landing page after changes
- ❌ Not checking browser console for errors
- ❌ Hardcoding API keys in client-side code
- ❌ Breaking responsive design (always test mobile)
- ❌ Not backing up before major changes

---

## Quick Reference

| Task | File | Line |
|------|------|------|
| Change Stripe link | `analysis/js/app.js` | 43 |
| Edit quiz questions | `analysis/js/app.js` | 83-155 |
| Change colors | `analysis/css/styles.css` | :root{} |
| Edit landing headline | `landing/src/components/Hero.tsx` | 31-34 |
| Modify archetypes | `analysis/js/components/ResultsPage.js` | 45-58 |
| Change scan duration | `analysis/js/app.js` | 292 |
| Update Google Analytics | `analysis/index.html` | 43 |
| Update Meta Pixel | `analysis/index.html` | 56 |
| Edit testimonials | `landing/src/components/Testimonials.tsx` | testimonials[] |
| Change FAQ | `landing/src/components/FAQ.tsx` | faqs[] |

---

## Need Help?

### Common Customization Scenarios

**"I want to charge $29 instead of $19"**
→ Create new Stripe Payment Link with $29 price, update line 43 in app.js

**"I want different quiz questions"**
→ Edit quizQuestions array in analysis/js/app.js lines 83-155

**"I want my brand colors"**
→ Edit CSS custom properties in analysis/css/styles.css and landing/src/index.css

**"I want different personality archetypes"**
→ Edit archetypes object in analysis/js/components/ResultsPage.js lines 45-58

**"I want to add my logo"**
→ Add `<img>` tag in landing/src/components/Hero.tsx and upload logo to root

**"I want the scan to take 30 seconds"**
→ Change setTimeout from 15000 to 30000 in analysis/js/app.js line 292

---

## Additional Resources

- **React Documentation:** https://react.dev
- **Tailwind CSS Docs:** https://tailwindcss.com/docs
- **Stripe API Reference:** https://stripe.com/docs/api
- **Vite Documentation:** https://vitejs.dev
- **JavaScript MDN Docs:** https://developer.mozilla.org/en-US/docs/Web/JavaScript

---

## Changelog Template

Keep track of your changes:

```markdown
## Version 1.1.0 - 2025-01-15

### Changed
- Updated Stripe payment link to new price
- Modified quiz questions 3 and 5
- Changed brand colors to match new logo

### Added
- New archetype: "The Innovator"
- Exit intent popup re-enabled

### Fixed
- Mobile responsive issue on results page
```

This helps you remember what you changed and rollback if needed.

---

**Questions?** Refer to APP_DOCUMENTATION.md for architecture details.
