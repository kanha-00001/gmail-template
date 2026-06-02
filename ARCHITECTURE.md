# Project Architecture - Before & After

## BEFORE: Monolithic Structure

```
❌ Single Large HTML File
   └── AUMFunds_Lumpsum_Confirmation.html (1 file, ~500+ lines)
       ├── All CSS inline
       ├── All HTML mixed together
       └── No separation of concerns
       
Problems:
- Hard to maintain
- Hard to reuse components
- Hard to customize
- Hard to test individual parts
- Difficult for team collaboration
```

---

## AFTER: Modular Component Structure

```
✅ Organized Component Architecture

src/
├── config/
│   └── email-config.js
│       ├── Brand configuration
│       ├── Default values
│       ├── Support info
│       └── Footer links
│
├── templates/
│   ├── styles.html              [Shared CSS]
│   ├── layout.html              [Main wrapper]
│   │
│   └── components/              [Individual Components]
│       ├── header.html          [Logo + Branding]
│       ├── success-badge.html   [Confirmation Badge]
│       ├── body.html            [Greeting + Intro]
│       ├── transaction-card.html[Investment Details]
│       ├── info-box.html        [Info Section]
│       ├── cta.html             [Call-to-Action Button]
│       ├── support-strip.html   [Support Contact]
│       ├── disclaimer.html      [Legal Disclaimer]
│       └── footer.html          [Footer]
│
└── mail/
    ├── template-builder.js      [Component Composer]
    │   ├── loadComponent()
    │   ├── replacePlaceholders()
    │   ├── generateTransactionRows()
    │   ├── generateSupportItems()
    │   └── buildLumpsumConfirmationEmail()
    │
    ├── email-service.js         [Email Sender]
    │   ├── initializeTransporter()
    │   ├── sendLumpsumConfirmationEmail()
    │   └── sendCustomEmail()
    │
    └── examples.js              [Usage Examples]

Benefits:
✅ Easy to maintain - each component is focused
✅ Reusable - use same component in different emails
✅ Scalable - add new email types easily
✅ Testable - test components independently
✅ Collaborative - team works on different components
✅ Customizable - swap or modify components
```

---

## Data Flow

```
Client Request
    │
    ├─→ POST /send-lumpsum-confirmation
    │   └─→ server.js
    │       └─→ emailService.sendLumpsumConfirmationEmail()
    │           └─→ email-service.js
    │               └─→ buildLumpsumConfirmationEmail(emailData)
    │                   └─→ template-builder.js
    │                       ├─→ loadComponent('header')
    │                       ├─→ loadComponent('success-badge')
    │                       ├─→ loadComponent('body')
    │                       ├─→ generateTransactionRows()
    │                       ├─→ loadComponent('transaction-card')
    │                       ├─→ loadComponent('info-box')
    │                       ├─→ loadComponent('cta')
    │                       ├─→ loadComponent('support-strip')
    │                       ├─→ generateSupportItems()
    │                       ├─→ loadComponent('disclaimer')
    │                       ├─→ loadComponent('footer')
    │                       ├─→ generateFooterLinks()
    │                       └─→ replacePlaceholders()
    │                           └─→ Complete HTML
    │                               └─→ Sent via Nodemailer
    │
    └─→ POST /preview-lumpsum-confirmation
        └─→ Returns HTML for preview (no email sent)
```

---

## Component Relationships

```
                            LAYOUT
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
      HEADER          SUCCESS-BADGE            BODY
        │                     │                     │
     STYLES             STYLES                STYLES
                              │                     │
                              └─────────────────────┴──────────────┐
                                                                   │
                    ┌──────────────────────────────────────────────┤
                    │                                              │
            TRANSACTION-CARD                                   CTA
                    │
                 STYLES

           ┌────────────────────┐
           │                    │
    SUPPORT-STRIP         DISCLAIMER
           │                    │
        STYLES              STYLES
           │
        FOOTER
           │
        STYLES
```

---

## Key Functions

### Template Builder Functions

```javascript
// Load components
loadComponent('header') → HTML string with {{placeholders}}

// Generate dynamic content
generateTransactionRows({ folio, amount, ... }) → HTML rows

// Replace placeholders
replacePlaceholders(html, { key: 'value' }) → complete HTML

// Main builder
buildLumpsumConfirmationEmail(emailData) → final HTML
```

### Email Service Functions

```javascript
// Setup
initializeTransporter(email, password) → nodemailer transporter

// Send emails
sendLumpsumConfirmationEmail(transporter, emailData) → promise
sendCustomEmail(transporter, emailData) → promise
```

---

## File Sizes (Approximate)

| File | Lines | Purpose |
|------|-------|---------|
| header.html | ~5 | Logo & header |
| success-badge.html | ~8 | Confirmation badge |
| body.html | ~5 | Greeting & intro |
| transaction-card.html | ~5 | Transaction table |
| info-box.html | ~5 | Info section |
| cta.html | ~5 | CTA button |
| support-strip.html | ~4 | Support contacts |
| disclaimer.html | ~5 | Disclaimer text |
| footer.html | ~10 | Footer |
| **styles.html** | **~350** | All CSS |
| **layout.html** | **~15** | Main wrapper |
| **template-builder.js** | **~300** | Composer logic |
| **email-service.js** | **~80** | Email sender |
| **email-config.js** | **~80** | Configuration |
| **examples.js** | **~150** | Usage examples |

**Total: ~1000 lines of organized, maintainable code**

---

## Extension Points

### Add a New Email Type

1. Create components in `src/templates/components/new-type/`
2. Create builder in `src/mail/new-type-builder.js`
3. Add endpoint in `server.js`
4. Add examples in `src/mail/examples.js`

### Customize for Another Brand

1. Update `src/config/email-config.js`
2. Create brand-specific components
3. Override defaults in API request

### Add Dynamic Features

1. Add database layer
2. Store template components in DB
3. Allow admin to edit components
4. Version control templates

---

## API Summary

```
GET  /health                          → Check service status
POST /send-email                      → Send custom HTML email
POST /send-lumpsum-confirmation       → Send lumpsum email
POST /preview-lumpsum-confirmation    → Preview email HTML
```

---

## What's Different?

### Old Approach
```javascript
// Load single 500-line HTML file
const html = fs.readFileSync('template.html');
await transporter.sendMail({ html });
```

### New Approach
```javascript
// Compose email from components
const html = buildLumpsumConfirmationEmail({
  investorName: 'Jane',
  transactions: { folio: '123', amount: '100000' }
});
await emailService.sendLumpsumConfirmationEmail(transporter, emailData);
```

**Result:** More flexible, maintainable, and scalable! 🎉
