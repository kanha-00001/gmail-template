# Email Component System - Usage Guide

This project now has a fully modularized email template system. Each email component is in its own file, making it easy to customize, reuse, and maintain.

## Project Structure

```
src/
├── mail/
│   ├── email-service.js        # Email sending service
│   └── template-builder.js     # Template composition & rendering
├── templates/
│   ├── components/             # Individual email components
│   │   ├── header.html         # Logo & header section
│   │   ├── success-badge.html  # Success confirmation badge
│   │   ├── body.html           # Body greeting & intro
│   │   ├── transaction-card.html # Transaction details table
│   │   ├── info-box.html       # Info box (What happens next?)
│   │   ├── cta.html            # Call-to-action button
│   │   ├── support-strip.html  # Support contact section
│   │   ├── disclaimer.html     # Disclaimer section
│   │   └── footer.html         # Footer section
│   ├── styles.html             # All CSS styles
│   └── layout.html             # Main wrapper & structure
```

## API Endpoints

### 1. Send Lumpsum Confirmation Email

**POST** `/send-lumpsum-confirmation`

Sends a complete lumpsum confirmation email with dynamic content.

**Request Body:**
```json
{
  "to": "investor@example.com",
  "subject": "Investment Confirmation - AUM Funds",
  "investorName": "John Doe",
  "transactions": {
    "folio": "FL123456",
    "scheme": "AUM Growth Fund",
    "schemeTag": "SIF",
    "plan": "Direct",
    "option": "Growth",
    "amount": "1,00,000",
    "units": "1,234.56",
    "transactionDate": "24-Apr-2026",
    "distributor": "ABC Distributor"
  },
  "support": {
    "email": "support@aumfund.com",
    "website": "https://aumfunds.com",
    "websiteLabel": "aumfunds.com",
    "responseTime": "Within 24 Hours",
    "logoUrl": "https://firebasestorage.googleapis.com/..."
  },
  "footerLinks": [
    { "url": "https://aumfunds.com/privacy-policy", "text": "Privacy Policy" },
    { "url": "https://aumfunds.com/terms-conditions", "text": "Terms & Conditions" }
  ]
}
```

**Response:**
```json
{
  "message": "Lumpsum confirmation email sent successfully.",
  "messageId": "<email-id>",
  "accepted": ["investor@example.com"]
}
```

### 2. Preview Email HTML

**POST** `/preview-lumpsum-confirmation`

Renders the email HTML without sending. Useful for testing & validation.

**Request Body:** (same as `/send-lumpsum-confirmation`)

**Response:**
```json
{
  "message": "Email preview generated successfully.",
  "html": "<html>...</html>"
}
```

### 3. Send Custom Email

**POST** `/send-email`

Send any custom HTML email.

**Request Body:**
```json
{
  "to": "recipient@example.com",
  "subject": "Your Email Subject",
  "html": "<html>...</html>"
}
```

### 4. Health Check

**GET** `/health`

Check if the service is running.

---

## Customizing Components

Each component can be easily customized by editing the corresponding file in `src/templates/components/`.

### Example: Update Header

Edit `src/templates/components/header.html`:
```html
<div class="header">
  <div class="logo-container">
    <img src="{{logoUrl}}" alt="Your Logo">
    <div class="logo-tagline">{{tagline}}</div>
  </div>
</div>
```

### Available Placeholders

Common placeholders used across components:

- `{{logoUrl}}` - Logo image URL
- `{{tagline}}` - Header tagline
- `{{successTitle}}` - Success badge title
- `{{investorName}}` - Recipient name
- `{{tableRows}}` - Transaction table rows (auto-generated)
- `{{supportItems}}` - Support section items (auto-generated)
- `{{footerLinks}}` - Footer links (auto-generated)

---

## Programmatic Usage

Use the template builder in your own modules:

```javascript
const { buildLumpsumConfirmationEmail } = require('./src/mail/template-builder');

const emailData = {
  investorName: 'Jane Smith',
  transactions: {
    folio: 'FL999999',
    scheme: 'Premium Growth',
    amount: '5,00,000',
    units: '5,555.55'
  }
};

const html = buildLumpsumConfirmationEmail(emailData);
console.log(html); // Full HTML ready to send
```

---

## Adding New Components

To add a new component:

1. **Create the component file** in `src/templates/components/component-name.html`
2. **Add placeholders** for dynamic content: `{{variableName}}`
3. **Update layout.html** to include the new component: `{{componentName}}`
4. **Export from template-builder.js** if it needs dynamic data generation
5. **Use in buildLumpsumConfirmationEmail()** function

---

## Available Functions

### `template-builder.js`

- `loadComponent(componentName)` - Load a component file
- `loadLayout()` - Load the main layout template
- `loadStyles()` - Load all CSS styles
- `replacePlaceholders(content, data)` - Replace {{placeholder}} with values
- `generateTransactionRows(txnData)` - Generate transaction table rows
- `generateSupportItems(supportData)` - Generate support section items
- `generateFooterLinks(links)` - Generate footer links
- `buildLumpsumConfirmationEmail(emailData)` - Build complete email HTML

### `email-service.js`

- `initializeTransporter(emailUser, password)` - Set up email transporter
- `sendLumpsumConfirmationEmail(transporter, emailData)` - Send lumpsum email
- `sendCustomEmail(transporter, emailData)` - Send custom HTML email

---

## Environment Variables

Create a `.env` file:

```env
PORT=3000
EMAIL_USER=your-gmail@gmail.com
EMAIL_APP_PASSWORD=your-app-password
DEFAULT_TO=default-recipient@example.com
FROM_NAME=AUM Funds
```

---

## Testing

### 1. Start the server
```bash
npm start
```

### 2. Test email preview
```bash
curl -X POST http://localhost:3000/preview-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{
    "investorName": "Test User",
    "transactions": {
      "folio": "FL123456",
      "scheme": "Test Scheme",
      "amount": "100000"
    }
  }'
```

### 3. Send test email
```bash
curl -X POST http://localhost:3000/send-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{
    "to": "your-email@example.com",
    "investorName": "Test User",
    "transactions": {
      "folio": "FL123456",
      "scheme": "Test Scheme",
      "amount": "100000"
    }
  }'
```

---

## Benefits of Modular Structure

✅ **Easy Maintenance** - Change one component without affecting others
✅ **Reusability** - Use components in different email templates
✅ **Scalability** - Add new email types easily
✅ **Testing** - Test individual components in isolation
✅ **Collaboration** - Team members can work on different components
✅ **Versioning** - Track changes to specific components
✅ **Performance** - Load only needed components
✅ **Flexibility** - Swap components or create variations

---

## Next Steps

1. Create more email templates (confirmation, invoice, etc.)
2. Add database to store email templates
3. Create admin dashboard for template management
4. Add email queue for bulk sending
5. Implement email tracking & analytics
