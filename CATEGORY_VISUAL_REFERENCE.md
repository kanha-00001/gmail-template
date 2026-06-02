# Category Email System - Visual Reference

## 📊 Complete File Structure

```
gmail template/
├── CATEGORY_INTEGRATION_SUMMARY.md    ← Start here!
├── CATEGORIES_GUIDE.md                 ← Full documentation
├── CATEGORY_EXAMPLES.js                ← Code examples
├── server.js                           ← 10 new endpoints
│
├── src/
│   ├── mail/
│   │   ├── category-builder.js         ← Universal builder
│   │   ├── email-service.js            ← 5 new functions
│   │   ├── builders/
│   │   │   ├── kyc-builder.js
│   │   │   ├── account-creation-builder.js
│   │   │   ├── email-verification-builder.js
│   │   │   ├── welcome-builder.js
│   │   │   └── order-placement-builder.js
│   │   ├── template-builder.js         ← Original (unchanged)
│   │   ├── test.js
│   │   └── examples.js
│   │
│   └── templates/
│       ├── categories/
│       │   ├── kyc/
│       │   │   ├── components/
│       │   │   │   ├── header.html
│       │   │   │   ├── status-banner.html
│       │   │   │   ├── body.html
│       │   │   │   ├── cta.html
│       │   │   │   ├── support.html
│       │   │   │   ├── footer.html
│       │   │   │   └── disclaimer.html
│       │   │   ├── layout.html
│       │   │   └── styles.html
│       │   │
│       │   ├── account-creation/      (same structure)
│       │   ├── email-verification/    (same structure)
│       │   ├── welcome/               (same structure)
│       │   └── order-placement/       (same structure)
│       │
│       ├── components/                (original lumpsum components)
│       ├── layout.html                (original)
│       └── styles.html                (original)
│
└── (other files: README, QUICKSTART, etc.)
```

---

## 🎯 Email Sending Flow (Request → Response)

```
┌─────────────────────────────────────────────────────┐
│          CLIENT REQUEST                             │
│  POST /send-kyc-email                              │
│  { to, userName, kycType, ... }                    │
└──────────────┬──────────────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────────────┐
│          SERVER ENDPOINT (server.js)                │
│  ✓ Validate request                                │
│  ✓ Merge with defaults                             │
│  ✓ Call sendKYCEmail()                             │
└──────────────┬──────────────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────────────┐
│    CATEGORY BUILDER (kyc-builder.js)               │
│  ✓ Get KYC defaults                                │
│  ✓ Merge with email data                           │
│  ✓ Call buildKYCEmail()                            │
└──────────────┬──────────────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────────────┐
│   UNIVERSAL BUILDER (category-builder.js)          │
│  ✓ Load layout.html                                │
│  ✓ Load all 7 components                           │
│  ✓ Load styles.html                                │
│  ✓ Replace {{placeholders}}                        │
│  ✓ Compose final HTML                              │
└──────────────┬──────────────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────────────┐
│   EMAIL SERVICE (email-service.js)                 │
│  ✓ Build mail options                              │
│  ✓ Send via Gmail SMTP                             │
│  ✓ Return messageId or error                       │
└──────────────┬──────────────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────────────┐
│   CLIENT RESPONSE                                  │
│  {                                                 │
│    "success": true,                               │
│    "messageId": "...",                            │
│    "accepted": ["user@example.com"]               │
│  }                                                 │
└─────────────────────────────────────────────────────┘
```

---

## 📧 5 Categories at a Glance

### 🔐 KYC Category
```
📋 Type: pending → Action Required
✅ Type: completed → Approved
❌ Type: failed → Resubmit
⏰ Type: reminder → Nudge
```

### 👤 Account Creation
```
🎉 Single template for all accounts
✓ Shows account ID
✓ Links to dashboard
```

### ✉️ Email Verification
```
📧 Single template for verification
✓ Shows verification code
✓ Shows expiry time
✓ CTA button + code fallback
```

### 👋 Welcome
```
🌟 Single template for new verified users
✓ Shows investment options
✓ Feature highlights
✓ Explore investments CTA
```

### 📦 Order Placement
```
📦 Type: placed → Processing
✓ Type: completed → Done
✓ Order details table
✓ Tracking information
```

---

## 🔌 10 API Endpoints Summary

```
KYC ENDPOINTS:
  POST /send-kyc-email                    ← Send KYC email
  POST /preview-kyc-email                 ← Preview KYC HTML

ACCOUNT CREATION ENDPOINTS:
  POST /send-account-creation-email       ← Send account email
  POST /preview-account-creation-email    ← Preview account HTML

EMAIL VERIFICATION ENDPOINTS:
  POST /send-email-verification-email     ← Send verification
  POST /preview-email-verification-email  ← Preview verification

WELCOME ENDPOINTS:
  POST /send-welcome-email                ← Send welcome
  POST /preview-welcome-email             ← Preview welcome

ORDER PLACEMENT ENDPOINTS:
  POST /send-order-placement-email        ← Send order
  POST /preview-order-placement-email     ← Preview order

LEGACY ENDPOINTS (Still working):
  POST /send-email                        ← Send custom HTML
  POST /send-lumpsum-confirmation         ← Send lumpsum
  POST /preview-lumpsum-confirmation      ← Preview lumpsum
  GET  /health                            ← Health check
```

---

## 🧩 Component Anatomy (7 Components per Category)

```
┌────────────────────────────────────────────┐
│           HEADER                          │
│  [Logo] Safal Money [SMART INVESTING]     │
│  ───────────────────────────────────────  │
└────────────────────────────────────────────┘

┌────────────────────────────────────────────┐
│        STATUS BANNER                       │
│  🔐 KYC Verification Pending              │
│     Action required from you               │
└────────────────────────────────────────────┘

┌────────────────────────────────────────────┐
│           BODY                             │
│  Hello {{userName}},                       │
│  {{bodyTitle}}                            │
│  {{bodyText}}                             │
│  {{reason}} (if applicable)                │
└────────────────────────────────────────────┘

┌────────────────────────────────────────────┐
│      CTA (Call To Action)                  │
│        [Complete KYC Button]               │
│      Or copy verification code              │
└────────────────────────────────────────────┘

┌────────────────────────────────────────────┐
│          SUPPORT                           │
│  Need Help?                                │
│  📧 support@safalmoney.com                │
│  📞 +91 1234567890                        │
└────────────────────────────────────────────┘

┌────────────────────────────────────────────┐
│        DISCLAIMER                          │
│  ⚠️  Important Security Notice             │
│  Don't share this email...                 │
└────────────────────────────────────────────┘

┌────────────────────────────────────────────┐
│          FOOTER                            │
│  © 2024 Safal Money                       │
│  sent to {{userEmail}}                     │
└────────────────────────────────────────────┘
```

---

## 🔄 Data Flow Examples

### Example 1: KYC Pending Email
```
Input:
{
  "to": "user@example.com",
  "userName": "Rajesh",
  "kycType": "pending",
  "reason": "Address proof unclear"
}

Defaults (from kyc-builder):
{
  "statusIcon": "📋",
  "statusTitle": "KYC Verification Pending",
  "bodyTitle": "Complete Your KYC"
}

Merged:
{
  "to": "user@example.com",
  "userName": "Rajesh",
  "kycType": "pending",
  "reason": "Address proof unclear",
  "statusIcon": "📋",
  "statusTitle": "KYC Verification Pending",
  "bodyTitle": "Complete Your KYC"
}

Component Replacements:
header.html         → Hello from {{brandName}} → Hello from Safal Money
status-banner.html  → {{statusIcon}} {{statusTitle}}
                   → 📋 KYC Verification Pending
body.html           → {{bodyTitle}} {{reason}}
                   → Complete Your KYC
                   → Address proof unclear
cta.html            → {{ctaUrl}} {{ctaText}}
footer.html         → {{userEmail}}
```

---

## 📋 Data Parameters by Category

```
COMMON TO ALL:
  to              → Recipient email
  userName        → User's name
  ctaUrl          → Button URL
  subject         → Email subject

KYC SPECIFIC:
  kycType         → pending|completed|failed|reminder
  reason          → Why verification failed/pending
  requiredDocuments → List of documents needed

ACCOUNT SPECIFIC:
  accountId       → New account ID

VERIFICATION SPECIFIC:
  verificationCode      → OTP code
  verificationLink      → Verification URL
  expiryTime            → How long link is valid

WELCOME SPECIFIC:
  investmentOptions    → Available investments

ORDER SPECIFIC:
  orderType             → placed|completed
  orderId               → Order ID
  investmentName        → Investment name
  amount                → Investment amount
  units                 → Number of units
  price                 → Price per unit
  orderDate             → Date of order
  expectedDelivery      → Expected delivery date
```

---

## 🧪 Testing Workflow

```
1. START SERVER
   npm install && node server.js

2. PREVIEW ENDPOINT (No Email Sent)
   curl http://localhost:3000/preview-kyc-email \
     -d '{"userName": "Test", "kycType": "pending"}'
   ✓ Returns HTML in response
   ✓ Can save/open in browser

3. REVIEW HTML
   ✓ Check layout
   ✓ Check styling
   ✓ Check placeholders replaced

4. SEND ENDPOINT (Email Sent)
   curl http://localhost:3000/send-kyc-email \
     -d '{"to": "user@email.com", "userName": "Test"}'
   ✓ Email delivered
   ✓ Returns messageId

5. VERIFY RECEIPT
   ✓ Check email inbox
   ✓ Verify all content correct
   ✓ Test CTA links
```

---

## 🎯 Integration Points

### With Your Backend
```javascript
// 1. Import builders
const { buildKYCEmail } = require('./src/mail/builders/kyc-builder');

// 2. Build email HTML
const html = buildKYCEmail({
  userName: 'John',
  kycType: 'pending'
});

// 3. Send via your service
sendEmailViaYourService(html);

// Or use endpoints:
fetch('/send-kyc-email', {
  method: 'POST',
  body: JSON.stringify({ to, userName, kycType })
});
```

### With Your Database
```javascript
// Save sent email
const result = await emailService.sendKYCEmail(transporter, data);
const emailRecord = {
  recipient: data.to,
  category: 'kyc',
  type: data.kycType,
  messageId: result.messageId,
  sentAt: new Date(),
  html: result.html
};
db.emails.insert(emailRecord);
```

---

## ✨ Key Advantages

| Feature | Benefit |
|---------|---------|
| **5 Categories** | Organized, specific email flows |
| **2 Types per Category** | Flexible variants (KYC, Order) |
| **7 Reusable Components** | Consistent design, easy to update |
| **Preview Endpoints** | Test before sending |
| **Placeholder System** | Any field customizable |
| **Dynamic Defaults** | Less data needed in requests |
| **Responsive CSS** | Works on all devices |
| **Gmail Integration** | Reliable SMTP delivery |
| **Modular Architecture** | Easy to extend |
| **Complete Docs** | Well documented |

---

## 🚀 Usage Summary

```
PREVIEW EMAIL
→ curl /preview-{category}-email

SEND EMAIL
→ curl /send-{category}-email

CATEGORIES
→ kyc, account-creation, email-verification, welcome, order-placement

RESPONSE
→ { success, messageId, accepted } or { success: false, error }
```

---

## 📚 Documentation Map

| File | Purpose |
|------|---------|
| `CATEGORY_INTEGRATION_SUMMARY.md` | Overview & architecture |
| `CATEGORIES_GUIDE.md` | Complete API reference |
| `CATEGORY_EXAMPLES.js` | Code & CURL examples |
| `README.md` | Original project docs |
| `QUICKSTART.md` | Getting started |

---

## 💡 Next Steps

1. ✅ **Review structure** - Understand the 5 categories
2. ✅ **Test endpoints** - Use preview endpoints first
3. ✅ **Review docs** - Read CATEGORIES_GUIDE.md
4. ✅ **Integrate** - Add to your application
5. ✅ **Monitor** - Check email deliverability

**You're all set! 🎉**
