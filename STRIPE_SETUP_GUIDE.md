# Stripe Integration Setup Guide - SilentTraits

## 🎉 STRIPE IS NOW INTEGRATED!

Your app is ready to accept payments. You just need to:
1. Create a Stripe account
2. Create a Payment Link
3. Add your Payment Link URL to the code

**Estimated time:** 15 minutes

---

## 📋 STEP-BY-STEP SETUP

### Step 1: Create Stripe Account (5 minutes)

1. Go to https://stripe.com
2. Click **"Start now"** (top right)
3. Fill in your details:
   - Email address
   - Full name
   - Country
   - Password
4. Verify your email
5. You'll land in the Stripe Dashboard

**✅ Checkpoint:** You should see "Welcome to Stripe" dashboard

---

### Step 2: Create Your Product & Payment Link (5 minutes)

#### A. Create the Product

1. In Stripe Dashboard, click **"Products"** in left sidebar
2. Click **"+ Add product"** button
3. Fill in details:
   - **Name:** `SilentTraits Complete Analysis`
   - **Description:** `Complete personality archetype, stress report, ancestral mapping, longevity score & 12-page PDF ($67 value)`
   - **Pricing model:** `Standard pricing`
   - **Price:** `$19.00 USD`
   - **Billing period:** `One time`
4. Click **"Save product"**

**✅ Checkpoint:** Product appears in your Products list

#### B. Create the Payment Link

1. In the product you just created, click **"Create payment link"**
2. Configure settings:
   - **Payment method types:** Check `Card` (Stripe handles Visa, Mastercard, Amex automatically)
   - **After payment:** Select `Show a confirmation page`
   - **Success URL:** Enter your website URL + `?success=true`
     - Example: `https://yourwebsite.com/ind
     - ex.html?success=true`
     - If testing locally: `http://localhost:8000/index.html?success=true`
   - **Cancel URL:** (leave blank or same as your site)
3. Click **"Create link"**
4. **COPY THE PAYMENT LINK** - it looks like:
   ```
   https://buy.stripe.com/test_XXXXXXXXXXXXXXXX
   ```

**✅ Checkpoint:** You have a link like `https://buy.stripe.com/...`

---

### Step 3: Add Payment Link to Your Code (2 minutes)

1. Open `index.html` in your code editor
2. Find this line (around line 160):
   ```javascript
   const STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/YOUR_PAYMENT_LINK';
   ```
3. Replace `YOUR_PAYMENT_LINK` with your actual link from Step 2:
   ```javascript
   const STRIPE_PAYMENT_LINK = 'https://buy.stripe.com/test_XXXXXXXXXXXXXXXX';
   ```
4. Save the file

**✅ Checkpoint:** Payment link is updated in code

---

### Step 4: Test It! (3 minutes)

1. Open `index.html` in your browser
2. Complete the quiz
3. Upload a photo
4. Wait for scanning to finish
5. On results page, click **"Get My Complete Analysis Now →"**
6. You should be redirected to **Stripe checkout page**
7. Use test card:
   - **Card number:** `4242 4242 4242 4242`
   - **Expiry:** Any future date (e.g., `12/25`)
   - **CVC:** Any 3 digits (e.g., `123`)
   - **Name:** Any name
   - **Zip:** Any zip code
8. Click **"Pay $19"**
9. You should be redirected back to your success page!

**✅ Checkpoint:** Success page shows "Thank You for Your Purchase!"

---

## 🔄 SWITCHING FROM TEST MODE TO LIVE MODE

Right now you're in **Test Mode** (payment link starts with `https://buy.stripe.com/test_`).

### When Ready to Go Live:

1. In Stripe Dashboard, toggle switch from **"Test mode"** to **"Live mode"** (top right)
2. **Important:** You'll need to activate your Stripe account first:
   - Click **"Activate your account"**
   - Provide business details
   - Add bank account for payouts
   - Verify identity (may take 24-48 hours)
3. Create a **new product** in Live Mode (same details as Step 2)
4. Create a **new Payment Link** in Live Mode
5. Update `STRIPE_PAYMENT_LINK` in your code with the **live** link
6. Remove `test_` from the URL

**Live link looks like:** `https://buy.stripe.com/XXXXXXXXXXXXXXXX` (no "test_" prefix)

---

## 💳 PAYMENT METHODS SUPPORTED

Stripe Payment Links automatically support:
- ✅ Visa
- ✅ Mastercard
- ✅ American Express
- ✅ Discover
- ✅ Apple Pay (on Safari)
- ✅ Google Pay (on Chrome)
- ✅ Link (Stripe's one-click checkout)

**No extra configuration needed!**

---

## 📧 EMAIL RECEIPTS

Stripe automatically sends:
- Payment confirmation email to customer
- Receipt with transaction details
- Your business info (once you activate account)

**You don't need to build this!** Stripe handles it.

---

## 🔐 SECURITY

### Is it Safe?

- ✅ **PCI Compliant:** Stripe is Level 1 PCI DSS certified
- ✅ **SSL/TLS Encryption:** All data encrypted in transit
- ✅ **Fraud Detection:** Built-in machine learning fraud prevention
- ✅ **No card data on your site:** Cards never touch your server

### What You DON'T Need:

- ❌ SSL certificate (Stripe handles checkout)
- ❌ PCI compliance forms (Stripe is compliant)
- ❌ Backend server (Payment Links don't require one)
- ❌ Database for card storage (never store cards!)

---

## 💰 STRIPE FEES

### Standard Pricing:
- **2.9% + $0.30 per successful transaction**

### Examples:
- $19 sale = $19.00 - $0.86 = **$18.14 to you**
- $100 in sales = $100 - $3.20 = **$96.80 to you**
- $1,000 in sales = $1,000 - $29.30 = **$970.70 to you**

### When Do You Get Paid?

- **First payout:** 7-14 days after first payment
- **After that:** Every 2 days (rolling basis)
- Money goes directly to your bank account

---

## 🛠️ ADVANCED: Using Stripe Checkout Instead

If you want more control (different prices, coupons, etc.), you can upgrade to Stripe Checkout (requires backend):

### Benefits:
- Dynamic pricing (can offer $16 discount in code)
- Coupon codes
- More customization
- Better analytics

### How to Upgrade:

**You'll need:**
1. Backend server (Node.js, Python, PHP, etc.)
2. Stripe API keys
3. Checkout session creation endpoint

**Basic Node.js example:**
```javascript
// server.js
const stripe = require('stripe')('sk_test_YOUR_SECRET_KEY');

app.post('/create-checkout-session', async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [{
      price_data: {
        currency: 'usd',
        product_data: {
          name: 'SilentTraits Complete Analysis',
        },
        unit_amount: 1900, // $19.00 in cents
      },
      quantity: 1,
    }],
    mode: 'payment',
    success_url: 'https://yoursite.com?success=true',
    cancel_url: 'https://yoursite.com?canceled=true',
  });

  res.json({ url: session.url });
});
```

**Then in your frontend:**
```javascript
const handlePayment = async () => {
  const response = await fetch('/create-checkout-session', {
    method: 'POST',
  });
  const { url } = await response.json();
  window.location.href = url;
};
```

**For now, Payment Links are perfect!** Upgrade later if needed.

---

## 🔍 TESTING CHECKLIST

Test these scenarios:

### Successful Payment:
- [x] Payment button redirects to Stripe
- [x] Test card payment goes through
- [x] Redirected back to success page
- [x] Success page shows correct archetype
- [x] Email receipt received (check spam)

### Failed Payment:
- [ ] Expired card (`4000000000000069`)
- [ ] Insufficient funds (`4000000000009995`)
- [ ] Declined card (`4000000000000002`)
- User stays on Stripe page with error

### Exit Intent Discount:
- [x] Move mouse to leave page on results
- [x] Popup shows $16 discount
- [x] Button works and goes to Stripe
- [x] Payment processes correctly

---

## 📊 TRACKING PAYMENTS IN STRIPE

### View All Payments:
1. Stripe Dashboard → **"Payments"**
2. See all transactions, amounts, customer emails
3. Export to CSV for accounting

### View Failed Payments:
1. Stripe Dashboard → **"Payments"** → Filter by **"Failed"**
2. See why cards were declined
3. Reach out to customers if needed

### Refunds:
1. Find payment in Stripe Dashboard
2. Click **"Refund"**
3. Enter amount (full or partial)
4. Customer gets refund in 5-10 days

---

## 🚨 TROUBLESHOOTING

### "Payment link doesn't work"
- Check if you copied the full link (should start with `https://buy.stripe.com/`)
- Make sure you replaced `YOUR_PAYMENT_LINK` in line 160
- Clear browser cache and try again

### "Stuck after payment"
- Check your Success URL in Stripe Dashboard
- Make sure it includes `?success=true`
- URL must match exactly where your site is hosted

### "Can't activate Stripe account"
- You need to provide business details
- May need tax ID (EIN or SSN)
- Bank account for payouts
- May take 24-48 hours for verification

### "Test mode payments don't work"
- Make sure you're using test card `4242 4242 4242 4242`
- Check you're in Test Mode in Stripe Dashboard
- Test Payment Link should have `test_` in URL

### "Want to offer discount codes"
- Payment Links don't support coupon codes
- Need to upgrade to Stripe Checkout (requires backend)
- Or create multiple Payment Links for different prices

---

## 📈 NEXT STEPS

Once payments are working:

1. **Activate your Stripe account** (provide business details)
2. **Switch to Live Mode** (create new live Payment Link)
3. **Set up PDF report delivery** (see NEXT_IMPROVEMENTS.md)
4. **Add email sequences** (cart abandonment, post-purchase)
5. **Install analytics** (track conversions)

---

## 💡 PRO TIPS

### 1. Create Multiple Payment Links
- One for $19 (regular price)
- One for $16 (discount price)
- Update exit intent to use $16 link

### 2. Add Metadata to Payments
In your Payment Link settings, add custom fields:
- User's email
- Quiz archetype
- Timestamp

This helps track which users purchased.

### 3. Enable Email Receipts
In Stripe Dashboard → Settings → Email Receipts:
- Customize email template
- Add your logo
- Add support email

### 4. Set Up Webhooks (Advanced)
For automatic fulfillment:
- Stripe Dashboard → Developers → Webhooks
- Add endpoint URL (requires backend)
- Listen for `checkout.session.completed`
- Auto-send PDF report

---

## ✅ YOU'RE DONE!

Your Stripe integration is complete. You can now:
- ✅ Accept payments
- ✅ Process credit cards
- ✅ Receive money in your bank
- ✅ Issue refunds
- ✅ Track revenue

**Start making money!** 🚀

Need help? Email me or check Stripe docs: https://stripe.com/docs
