# Quick Start Guide

## 🚀 Get Running in 2 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Create `.env` File
```bash
cat > .env << EOF
EMAIL_USER=your-email@gmail.com
EMAIL_APP_PASSWORD=your-app-password
DEFAULT_TO=recipient@example.com
FROM_NAME=AUM Funds
PORT=3000
EOF
```

### Step 3: Start Server
```bash
npm start
```

You should see:
```
Server running on http://localhost:3000
```

---

## 📬 Send Your First Email

### Option 1: Test Email Preview (No Gmail Needed)
```bash
curl -X POST http://localhost:3000/preview-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{
    "investorName": "John Doe",
    "transactions": {
      "folio": "FL123456",
      "scheme": "AUM Growth Fund",
      "amount": "1,00,000",
      "units": "1,234.56"
    }
  }'
```

This returns the complete HTML without sending an email. Open the HTML in a browser to preview.

### Option 2: Send Actual Email (Requires Gmail Setup)

Make sure you have:
1. ✅ Gmail account
2. ✅ [App Password](https://myaccount.google.com/apppasswords) generated
3. ✅ Environment variables set

Then send:
```bash
curl -X POST http://localhost:3000/send-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{
    "to": "investor@example.com",
    "investorName": "John Doe",
    "transactions": {
      "folio": "FL123456",
      "scheme": "AUM Growth Fund",
      "amount": "1,00,000",
      "units": "1,234.56",
      "transactionDate": "24-Apr-2026",
      "distributor": "ABC Distributor"
    }
  }'
```

---

## 📝 Common Tasks

### View All Components
```bash
ls src/templates/components/
```

### Edit Header
```bash
nano src/templates/components/header.html
```

### Edit Footer
```bash
nano src/templates/components/footer.html
```

### Update Branding
Edit `src/config/email-config.js` and update:
```javascript
const BRAND_CONFIG = {
  name: 'Your Company',
  logoUrl: 'https://your-logo-url.com/logo.png',
  tagline: 'Your Tagline Here'
};
```

### Customize Transaction Fields
Edit `src/mail/template-builder.js` function `generateTransactionRows()` to add more fields.

---

## 🧪 Test Examples

Run all examples:
```bash
node src/mail/examples.js
```

This will:
1. Generate 5 different email examples
2. Save one to `test-email-output.html`
3. Show character counts

Then open `test-email-output.html` in your browser to preview!

---

## 📚 File Structure Quick Reference

```
✅ Components (Edit these to change email design):
  src/templates/components/header.html
  src/templates/components/success-badge.html
  src/templates/components/body.html
  src/templates/components/transaction-card.html
  src/templates/components/info-box.html
  src/templates/components/cta.html
  src/templates/components/support-strip.html
  src/templates/components/disclaimer.html
  src/templates/components/footer.html

✅ Logic (Edit these to change email logic):
  src/mail/template-builder.js      (Compose components)
  src/mail/email-service.js         (Send emails)
  src/config/email-config.js        (Brand config)

✅ Server (Edit to add endpoints):
  server.js

✅ API Documentation:
  MODULARIZATION_GUIDE.md
  ARCHITECTURE.md
```

---

## 🔧 Make Your First Change

### Change the Success Badge Title

1. Open: `src/templates/components/success-badge.html`

2. Find: `{{successTitle}}`

3. See it's used in: `src/mail/template-builder.js` in the `buildLumpsumConfirmationEmail()` function

4. Test the change:
   ```bash
   curl -X POST http://localhost:3000/preview-lumpsum-confirmation \
     -H "Content-Type: application/json" \
     -d '{"successTitle": "Your Custom Title"}'
   ```

---

## 📖 Learn More

- **Full Guide**: See [MODULARIZATION_GUIDE.md](MODULARIZATION_GUIDE.md)
- **Architecture**: See [ARCHITECTURE.md](ARCHITECTURE.md)
- **Examples**: Run `node src/mail/examples.js`

---

## ✅ Next Steps

1. ✅ Set up Gmail app password (if sending emails)
2. ✅ Test preview endpoint
3. ✅ Send test email
4. ✅ Edit components to match your brand
5. ✅ Add more email templates
6. ✅ Integrate with your application

---

## 🆘 Troubleshooting

### "Cannot find module" errors
```bash
npm install
```

### Gmail not working
- Generate [App Password](https://myaccount.google.com/apppasswords)
- Check `.env` file is correct
- Check environment variables are loaded

### CSS not showing in preview
- This is normal. CSS is inline in the HTML.
- Open the HTML file directly in browser to see styling.

### Components not loading
- Check file names match exactly (case-sensitive on Linux/Mac)
- Check paths in `template-builder.js`

---

## 🎯 Success!

You now have a fully modular email system. You can:
- ✅ Send professional emails
- ✅ Customize components easily
- ✅ Add new email types
- ✅ Reuse components
- ✅ Collaborate with team members

Happy emailing! 📧
