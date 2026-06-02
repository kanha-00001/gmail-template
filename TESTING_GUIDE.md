# Gmail Email API - Testing Commands

## 🚀 Quick Start

### 1. Start the Server
```bash
npm start
```

Server runs on: `http://localhost:3000`

---

## 📋 CURL Commands

### 1. Health Check
Check if service is running:
```bash
curl -X GET http://localhost:3000/health
```

**Expected Response:**
```json
{"ok": true, "service": "gmail-html-mail-service"}
```

---

### 2. Preview Lumpsum Email (Complete Data)
Generate email HTML without sending:
```bash
curl -X POST http://localhost:3000/preview-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{
    "investorName": "Rajesh Kumar",
    "transactions": {
      "folio": "AUM-2026-FL-001234",
      "scheme": "AUM Aggressive Growth Fund",
      "schemeTag": "SIF",
      "plan": "Direct",
      "option": "Growth",
      "amount": "10,00,000",
      "units": "12,345.67",
      "transactionDate": "24-Apr-2026",
      "distributor": "ABC Investment Solutions"
    }
  }'
```

**Result:** Returns complete email HTML that you can save and open in browser

---

### 3. Preview Lumpsum Email (Minimal Data)
Test with just required fields:
```bash
curl -X POST http://localhost:3000/preview-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{
    "investorName": "Jane Doe",
    "transactions": {
      "folio": "FL-5678",
      "amount": "5,00,000"
    }
  }'
```

---

### 4. Preview with Custom Branding
Override default branding:
```bash
curl -X POST http://localhost:3000/preview-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{
    "investorName": "Test User",
    "brandName": "Your Company",
    "logoUrl": "https://your-logo.com/logo.png",
    "tagline": "Your Custom Tagline",
    "successTitle": "Success!",
    "transactions": {
      "folio": "CUSTOM-001",
      "amount": "2,50,000"
    }
  }'
```

---

### 5. Send Lumpsum Confirmation Email
Send actual email (requires Gmail setup):
```bash
curl -X POST http://localhost:3000/send-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{
    "to": "recipient@example.com",
    "subject": "Investment Confirmation - AUM Funds",
    "investorName": "Rajesh Kumar",
    "transactions": {
      "folio": "AUM-2026-FL-001234",
      "scheme": "AUM Aggressive Growth Fund",
      "schemeTag": "SIF",
      "plan": "Direct",
      "option": "Growth",
      "amount": "10,00,000",
      "units": "12,345.67",
      "transactionDate": "24-Apr-2026",
      "distributor": "ABC Investment Solutions"
    }
  }'
```

**Response:**
```json
{
  "message": "Lumpsum confirmation email sent successfully.",
  "messageId": "<email-id>",
  "accepted": ["recipient@example.com"]
}
```

---

### 6. Send Custom HTML Email
Send any custom HTML:
```bash
curl -X POST http://localhost:3000/send-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "recipient@example.com",
    "subject": "My Custom Email",
    "html": "<html><body><h1>Hello!</h1><p>This is a test email.</p></body></html>"
  }'
```

---

## 🔧 Testing Workflow

### Step 1: Verify Service is Running
```bash
curl http://localhost:3000/health
```

### Step 2: Test Email Preview (No Gmail Required)
```bash
curl -X POST http://localhost:3000/preview-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{"investorName": "Test", "transactions": {"folio": "FL123", "amount": "100000"}}'
```

Save the HTML response to a file and open in browser to preview.

### Step 3: Test with Different Data
Change the JSON data to test different scenarios:
- Different investor names
- Different transaction amounts
- Missing fields (uses defaults)
- Custom branding

### Step 4: Send Test Email (Requires Gmail)
Once comfortable with preview, send actual email using `send-lumpsum-confirmation`

---

## 📊 Request Body Reference

### Full Lumpsum Confirmation Email
```json
{
  "to": "recipient@example.com",
  "subject": "Custom Subject (optional)",
  "investorName": "John Doe",
  "transactions": {
    "folio": "FL123456",
    "scheme": "Growth Fund",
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
    "logoUrl": "https://..."
  },
  "footerLinks": [
    {"url": "https://example.com/privacy", "text": "Privacy Policy"},
    {"url": "https://example.com/terms", "text": "Terms"}
  ]
}
```

### Minimal Lumpsum Email
```json
{
  "to": "recipient@example.com",
  "investorName": "John Doe",
  "transactions": {
    "folio": "FL123",
    "amount": "100000"
  }
}
```

### Custom HTML Email
```json
{
  "to": "recipient@example.com",
  "subject": "Email Subject",
  "html": "<html>...</html>"
}
```

---

## 🎯 Testing Scenarios

### Scenario 1: Preview Email (No Email Required)
Perfect for UI testing without Gmail setup:
```bash
curl -X POST http://localhost:3000/preview-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{"investorName": "Test User", "transactions": {"folio": "FL-001"}}'
```

### Scenario 2: Test Default Values
See how system handles missing data:
```bash
curl -X POST http://localhost:3000/preview-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{"investorName": "Test"}'
```

### Scenario 3: Override Branding
Test custom branding:
```bash
curl -X POST http://localhost:3000/preview-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{"brandName": "My Company", "logoUrl": "https://my-logo.png"}'
```

### Scenario 4: Send Actual Email
After verifying with preview:
```bash
curl -X POST http://localhost:3000/send-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{"to": "your-email@gmail.com", "investorName": "Test"}'
```

---

## 💾 Save Response to File

### Save HTML Preview
```bash
curl -X POST http://localhost:3000/preview-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{"investorName": "Test", "transactions": {"folio": "FL-001", "amount": "100000"}}' \
  | jq -r '.html' > email_preview.html
```

Then open in browser:
```bash
# Windows
start email_preview.html

# macOS
open email_preview.html

# Linux
xdg-open email_preview.html
```

---

## 🚨 Common Issues

### Issue: "Cannot find module"
**Solution:** Run `npm install`

### Issue: "ECONNREFUSED"
**Solution:** Start server with `npm start`

### Issue: "Missing EMAIL_USER or EMAIL_APP_PASSWORD"
**Solution:** 
1. Create .env file
2. Add EMAIL_USER and EMAIL_APP_PASSWORD
3. Restart server

### Issue: Email not sending
**Solution:**
1. Check .env variables
2. Verify Gmail app password (not regular password)
3. Check recipient email is valid

---

## 📚 For More Information

- **Postman Collection:** Import `Gmail_Email_API.postman_collection.json`
- **Documentation:** See MODULARIZATION_GUIDE.md
- **Examples:** Run `node src/mail/examples.js`
- **Tests:** Run `node src/mail/test.js`

---

## 🎓 Next Steps

1. Start server: `npm start`
2. Run health check
3. Test preview endpoint (no Gmail required)
4. Configure .env if sending emails
5. Test send endpoint
6. Import Postman collection for GUI testing

Enjoy! 📧
