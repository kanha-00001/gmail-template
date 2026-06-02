# Category Email System Guide

## Overview

The email system now supports 5 email categories with modular, reusable components. Each category can handle multiple email types with dynamic content.

## Supported Categories

### 1. KYC (Know Your Customer)
**Types:** `pending`, `completed`, `failed`, `reminder`

Handles KYC verification emails with different statuses.

**Fields:**
- `to` - Recipient email
- `userName` - User's name (default: "User")
- `kycType` - Type of KYC email (default: "pending")
- `reason` - Reason for failure/action required
- `requiredDocuments` - List of required documents
- `ctaUrl` - CTA button URL (default: "https://safalmoney.com/kyc")
- `subject` - Email subject (optional)

**Endpoints:**
- `POST /send-kyc-email` - Send KYC email
- `POST /preview-kyc-email` - Preview KYC email

**Example Request:**
```json
{
  "to": "user@example.com",
  "userName": "Rajesh Kumar",
  "kycType": "pending",
  "reason": "Address proof needs to be clearer",
  "requiredDocuments": "ID Proof, Address Proof, PAN Card",
  "ctaUrl": "https://safalmoney.com/kyc/upload"
}
```

---

### 2. Account Creation
**Type:** Single email template

Sends account creation confirmation email.

**Fields:**
- `to` - Recipient email
- `userName` - User's name (default: "User")
- `accountId` - Account ID
- `ctaUrl` - CTA button URL (default: "https://safalmoney.com/dashboard")
- `subject` - Email subject (optional)

**Endpoints:**
- `POST /send-account-creation-email` - Send account creation email
- `POST /preview-account-creation-email` - Preview account creation email

**Example Request:**
```json
{
  "to": "user@example.com",
  "userName": "Priya Sharma",
  "accountId": "SM-2024-001234",
  "ctaUrl": "https://safalmoney.com/dashboard"
}
```

---

### 3. Email Verification
**Type:** Single email template

Sends email verification/OTP email.

**Fields:**
- `to` - Recipient email
- `userName` - User's name (default: "User")
- `verificationLink` - Verification link
- `verificationCode` - OTP/Verification code
- `expiryTime` - How long the link is valid (default: "24 hours")
- `ctaUrl` - CTA button URL (can be same as verificationLink)
- `subject` - Email subject (optional)

**Endpoints:**
- `POST /send-email-verification-email` - Send verification email
- `POST /preview-email-verification-email` - Preview verification email

**Example Request:**
```json
{
  "to": "user@example.com",
  "userName": "Arjun Patel",
  "verificationCode": "123456",
  "verificationLink": "https://safalmoney.com/verify?code=xyz789",
  "expiryTime": "10 minutes"
}
```

---

### 4. Welcome Email
**Type:** Single email template

Sends welcome email to new verified users.

**Fields:**
- `to` - Recipient email
- `userName` - User's name (default: "User")
- `investmentOptions` - Investment options available
- `ctaUrl` - CTA button URL (default: "https://safalmoney.com/invest")
- `subject` - Email subject (optional)

**Endpoints:**
- `POST /send-welcome-email` - Send welcome email
- `POST /preview-welcome-email` - Preview welcome email

**Example Request:**
```json
{
  "to": "user@example.com",
  "userName": "Neha Singh",
  "investmentOptions": "Mutual Funds, Direct Stocks, Gold ETFs",
  "ctaUrl": "https://safalmoney.com/invest"
}
```

---

### 5. Order Placement
**Types:** `placed`, `completed`

Handles order confirmation and completion emails.

**Fields:**
- `to` - Recipient email
- `userName` - User's name (default: "User")
- `orderType` - Type: `placed` or `completed` (default: "placed")
- `orderId` - Order ID
- `investmentName` - Name of investment
- `amount` - Investment amount
- `units` - Number of units
- `price` - Price per unit
- `orderDate` - Order date (default: today's date)
- `expectedDelivery` - Expected delivery date
- `ctaUrl` - CTA button URL (default: "https://safalmoney.com/orders")
- `subject` - Email subject (optional)

**Endpoints:**
- `POST /send-order-placement-email` - Send order placement email
- `POST /preview-order-placement-email` - Preview order placement email

**Example Request:**
```json
{
  "to": "user@example.com",
  "userName": "Vikram Reddy",
  "orderType": "placed",
  "orderId": "ORD-2024-567890",
  "investmentName": "Axis Bluechip Fund - Direct Growth",
  "amount": "50000",
  "units": "425.5",
  "price": "117.50",
  "orderDate": "2024-06-01",
  "expectedDelivery": "2024-06-05"
}
```

---

## Architecture

### Folder Structure
```
src/
├── mail/
│   ├── email-service.js        (Main email sending service)
│   ├── category-builder.js     (Category template builder)
│   ├── builders/
│   │   ├── kyc-builder.js
│   │   ├── account-creation-builder.js
│   │   ├── email-verification-builder.js
│   │   ├── welcome-builder.js
│   │   └── order-placement-builder.js
│   ├── template-builder.js     (Original lumpsum builder)
│   └── test.js
│
└── templates/
    ├── categories/
    │   ├── kyc/
    │   │   ├── components/
    │   │   │   ├── header.html
    │   │   │   ├── status-banner.html
    │   │   │   ├── body.html
    │   │   │   ├── cta.html
    │   │   │   ├── support.html
    │   │   │   ├── footer.html
    │   │   │   └── disclaimer.html
    │   │   ├── layout.html
    │   │   └── styles.html
    │   │
    │   ├── account-creation/
    │   ├── email-verification/
    │   ├── welcome/
    │   └── order-placement/
    │       (Same structure as kyc/)
    │
    └── (original lumpsum components)
```

### Component System

Each category has:
1. **Components** - Reusable HTML parts with placeholders
   - `header.html` - Email header with branding
   - `status-banner.html` - Status icon and title
   - `body.html` - Main content
   - `cta.html` - Call-to-action button
   - `support.html` - Support information
   - `footer.html` - Footer with brand info
   - `disclaimer.html` - Disclaimer text

2. **Layout** - Template structure that composes components
3. **Styles** - CSS styling for responsive emails

### Builder Pattern

Each category has a builder file:
```javascript
// Example: kyc-builder.js
const { buildCategoryEmail } = require('./category-builder');

function buildKYCEmail(kycData) {
  const emailData = {
    // Merge defaults with user data
    ...defaults[kycType],
    ...kycData
  };
  
  // Build final HTML
  return buildCategoryEmail('kyc', emailData);
}
```

---

## Usage Examples

### Send KYC Email
```bash
curl -X POST http://localhost:3000/send-kyc-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "user@example.com",
    "userName": "John Doe",
    "kycType": "pending",
    "reason": "Documents need clarification"
  }'
```

### Preview Account Creation Email
```bash
curl -X POST http://localhost:3000/preview-account-creation-email \
  -H "Content-Type: application/json" \
  -d '{
    "userName": "Jane Smith",
    "accountId": "ACC-123456"
  }'
```

### Send Order Email
```bash
curl -X POST http://localhost:3000/send-order-placement-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "user@example.com",
    "userName": "Raj Kumar",
    "orderType": "placed",
    "orderId": "ORD-987654",
    "investmentName": "HDFC Top 100 Fund",
    "amount": "100000",
    "units": "850",
    "price": "117.65"
  }'
```

---

## Customization

### Adding New Email Type to Existing Category

To add a new type to KYC (e.g., "approval"):

1. Update `src/mail/builders/kyc-builder.js`:
```javascript
const KYC_TYPES = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed',
  REMINDER: 'reminder',
  APPROVAL: 'approval'  // New
};

function getKYCDefaults(kycType) {
  const defaults = {
    // ... existing types
    approval: {
      emailTitle: 'KYC Approved | Safal Money',
      statusIcon: '✅',
      statusTitle: 'KYC Approved',
      statusSubtitle: 'You are all set to invest'
    }
  };
  // ...
}
```

2. Use in endpoint:
```bash
curl -X POST http://localhost:3000/send-kyc-email \
  -H "Content-Type: application/json" \
  -d '{"to": "user@example.com", "kycType": "approval"}'
```

### Styling Components

All category components use the same responsive design pattern. To modify styles:

1. Edit `src/templates/categories/{category}/styles.html`
2. Changes apply to all emails in that category

---

## All Endpoints Summary

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/send-kyc-email` | Send KYC email |
| POST | `/preview-kyc-email` | Preview KYC email |
| POST | `/send-account-creation-email` | Send account creation email |
| POST | `/preview-account-creation-email` | Preview account creation email |
| POST | `/send-email-verification-email` | Send verification email |
| POST | `/preview-email-verification-email` | Preview verification email |
| POST | `/send-welcome-email` | Send welcome email |
| POST | `/preview-welcome-email` | Preview welcome email |
| POST | `/send-order-placement-email` | Send order email |
| POST | `/preview-order-placement-email` | Preview order email |

---

## Common Fields (All Categories)

- `to` - Recipient email address
- `userName` - Recipient's name
- `ctaUrl` - Call-to-action URL
- `subject` - Email subject line (optional)

---

## Error Handling

All endpoints return standard error responses:

```json
{
  "error": "Failed to send email.",
  "details": "Error message from email service"
}
```

---

## Best Practices

1. **Always test with `/preview-*` endpoints first** to verify email content before sending
2. **Include `userName`** for personalized emails
3. **Use category-specific fields** for better customization
4. **Handle errors** and retry logic on client side
5. **Keep subject lines concise** for mobile displays

---

## Support

For questions or issues with category emails, check the email logs in the server output.
