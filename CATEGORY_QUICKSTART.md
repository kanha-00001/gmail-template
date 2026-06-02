# 🚀 Category Email System - Quick Start

## ⚡ Get Started in 5 Minutes

### Step 1: Start Server (30 seconds)
```bash
cd "c:\Users\kanhi\OneDrive\Desktop\gmail template"
npm install
node server.js
```

Expected output:
```
Server running on http://localhost:3000
```

### Step 2: Test Preview (Preview = No Email Sent)
```bash
curl -X POST http://localhost:3000/preview-kyc-email \
  -H "Content-Type: application/json" \
  -d '{"userName": "Test User", "kycType": "pending"}'
```

Response: HTML email preview (very long JSON with full HTML)

### Step 3: Open HTML in Browser
Copy the `html` value from response and save as `email-preview.html`, then open in browser.

### Step 4: Test Sending (Real Email)
```bash
curl -X POST http://localhost:3000/send-kyc-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "your-email@gmail.com",
    "userName": "Test User",
    "kycType": "pending"
  }'
```

Response: 
```json
{
  "message": "KYC email sent successfully.",
  "messageId": "...",
  "accepted": ["your-email@gmail.com"]
}
```

Check your inbox! ✉️

---

## 📧 Test All 5 Categories

### 1️⃣ KYC Email (4 Types)
```bash
# Preview
curl -X POST http://localhost:3000/preview-kyc-email \
  -H "Content-Type: application/json" \
  -d '{"userName": "John", "kycType": "pending", "reason": "ID proof needed"}'

# Send
curl -X POST http://localhost:3000/send-kyc-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "user@example.com",
    "userName": "John Doe",
    "kycType": "pending",
    "reason": "ID proof needs to be clearer"
  }'

# Try all types:
# kycType: "pending" - Documents Required
# kycType: "completed" - Approved
# kycType: "failed" - Rejected
# kycType: "reminder" - Nudge
```

### 2️⃣ Account Creation Email
```bash
# Preview
curl -X POST http://localhost:3000/preview-account-creation-email \
  -H "Content-Type: application/json" \
  -d '{"userName": "Jane Smith", "accountId": "ACC-12345"}'

# Send
curl -X POST http://localhost:3000/send-account-creation-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "user@example.com",
    "userName": "Jane Smith",
    "accountId": "SAM-2024-001234"
  }'
```

### 3️⃣ Email Verification
```bash
# Preview
curl -X POST http://localhost:3000/preview-email-verification-email \
  -H "Content-Type: application/json" \
  -d '{
    "userName": "Bob Wilson",
    "verificationCode": "123456",
    "expiryTime": "10 minutes"
  }'

# Send
curl -X POST http://localhost:3000/send-email-verification-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "user@example.com",
    "userName": "Bob Wilson",
    "verificationCode": "123456",
    "verificationLink": "https://example.com/verify?token=xyz",
    "expiryTime": "10 minutes"
  }'
```

### 4️⃣ Welcome Email
```bash
# Preview
curl -X POST http://localhost:3000/preview-welcome-email \
  -H "Content-Type: application/json" \
  -d '{"userName": "Alice Brown", "investmentOptions": "Mutual Funds, Stocks"}'

# Send
curl -X POST http://localhost:3000/send-welcome-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "user@example.com",
    "userName": "Alice Brown",
    "investmentOptions": "Mutual Funds, Direct Stocks, Gold ETFs"
  }'
```

### 5️⃣ Order Placement (2 Types)
```bash
# Preview - Order Placed
curl -X POST http://localhost:3000/preview-order-placement-email \
  -H "Content-Type: application/json" \
  -d '{
    "userName": "Charlie Davis",
    "orderType": "placed",
    "orderId": "ORD-12345",
    "investmentName": "HDFC Fund",
    "amount": "50000",
    "units": "425",
    "price": "117.50"
  }'

# Send - Order Placed
curl -X POST http://localhost:3000/send-order-placement-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "user@example.com",
    "userName": "Charlie Davis",
    "orderType": "placed",
    "orderId": "ORD-2024-567890",
    "investmentName": "Axis Bluechip Fund - Direct Growth",
    "amount": "50000",
    "units": "425.5",
    "price": "117.50",
    "orderDate": "2024-06-01",
    "expectedDelivery": "2024-06-05"
  }'

# Send - Order Completed
curl -X POST http://localhost:3000/send-order-placement-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "user@example.com",
    "userName": "Diana Evans",
    "orderType": "completed",
    "orderId": "ORD-2024-567890",
    "investmentName": "Axis Bluechip Fund - Direct Growth",
    "amount": "50000",
    "units": "425.5",
    "price": "117.50"
  }'
```

---

## 🎯 Complete Workflow Test

### Test Full User Journey
```bash
# 1. Account Creation
curl -X POST http://localhost:3000/send-account-creation-email \
  -H "Content-Type: application/json" \
  -d '{"to": "test@example.com", "userName": "New User", "accountId": "ACC-001"}'

# 2. Email Verification
curl -X POST http://localhost:3000/send-email-verification-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "test@example.com",
    "userName": "New User",
    "verificationCode": "123456"
  }'

# 3. KYC Pending
curl -X POST http://localhost:3000/send-kyc-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "test@example.com",
    "userName": "New User",
    "kycType": "pending",
    "reason": "Documents needed"
  }'

# 4. KYC Completed
curl -X POST http://localhost:3000/send-kyc-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "test@example.com",
    "userName": "New User",
    "kycType": "completed"
  }'

# 5. Welcome Email
curl -X POST http://localhost:3000/send-welcome-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "test@example.com",
    "userName": "New User"
  }'

# 6. Order Placed
curl -X POST http://localhost:3000/send-order-placement-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "test@example.com",
    "userName": "New User",
    "orderType": "placed",
    "orderId": "ORD-001",
    "investmentName": "Test Fund",
    "amount": "10000",
    "units": "100",
    "price": "100"
  }'

# 7. Order Completed
curl -X POST http://localhost:3000/send-order-placement-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "test@example.com",
    "userName": "New User",
    "orderType": "completed",
    "orderId": "ORD-001",
    "investmentName": "Test Fund",
    "amount": "10000",
    "units": "100",
    "price": "100"
  }'
```

---

## 🧪 Using Postman

### Import Category Endpoints
1. Open Postman
2. Click "Import"
3. Click "Paste Raw Text"
4. Paste this collection JSON:

```json
{
  "info": {
    "name": "Category Emails",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "KYC",
      "request": {
        "method": "POST",
        "header": [{"key": "Content-Type", "value": "application/json"}],
        "body": {
          "mode": "raw",
          "raw": "{\"to\": \"test@example.com\", \"userName\": \"User\", \"kycType\": \"pending\"}"
        },
        "url": {"raw": "http://localhost:3000/send-kyc-email", "protocol": "http", "host": ["localhost"], "port": ["3000"], "path": ["send-kyc-email"]}
      }
    }
  ]
}
```

Then create similar requests for other categories.

---

## 🔍 Debugging Tips

### Check if server is running
```bash
curl http://localhost:3000/health
# Response: {"ok":true,"service":"gmail-html-mail-service"}
```

### Preview before sending (ALWAYS DO THIS FIRST)
```bash
# Preview = No email sent, just HTML returned
curl -X POST http://localhost:3000/preview-kyc-email \
  -H "Content-Type: application/json" \
  -d '{"userName": "Test"}'
```

### Check email configuration
```bash
# Verify in .env file
cat .env
```

Should have:
```
EMAIL_USER=kanhiyagoyal2003@gmail.com
EMAIL_APP_PASSWORD=disannlzrtoyrsjg
```

### Check server logs
Look at terminal where server is running:
- If email sends: `Email sent successfully`
- If fails: Error message shown

---

## 📋 All Endpoints Quick Reference

```
KYC:
  POST /send-kyc-email → Send KYC email
  POST /preview-kyc-email → Preview KYC

ACCOUNT:
  POST /send-account-creation-email → Send account email
  POST /preview-account-creation-email → Preview account

VERIFICATION:
  POST /send-email-verification-email → Send verification
  POST /preview-email-verification-email → Preview verification

WELCOME:
  POST /send-welcome-email → Send welcome
  POST /preview-welcome-email → Preview welcome

ORDER:
  POST /send-order-placement-email → Send order
  POST /preview-order-placement-email → Preview order

LEGACY:
  POST /send-email → Send custom HTML
  POST /send-lumpsum-confirmation → Send lumpsum
  POST /preview-lumpsum-confirmation → Preview lumpsum
  GET /health → Health check
```

---

## ✅ Testing Checklist

- [ ] Server starts without errors
- [ ] `/health` endpoint returns OK
- [ ] Preview endpoints return HTML
- [ ] Can save preview HTML and open in browser
- [ ] HTML looks correct with all placeholders replaced
- [ ] Send endpoint returns messageId
- [ ] Email appears in inbox
- [ ] Email content is correct
- [ ] CTA links work
- [ ] Mobile view looks good (open in phone browser)
- [ ] All 5 categories work
- [ ] All 10 endpoints work

---

## 🎉 Success Indicators

✅ **Server Running**
```
Server running on http://localhost:3000
```

✅ **Health Check**
```json
{"ok": true, "service": "gmail-html-mail-service"}
```

✅ **Preview Works**
Email HTML returned with all placeholders replaced

✅ **Email Sent**
```json
{
  "message": "KYC email sent successfully.",
  "messageId": "<...@gmail.com>",
  "accepted": ["recipient@example.com"]
}
```

✅ **Email Received**
Email appears in recipient's inbox with:
- Correct subject line
- Proper formatting
- All content visible
- Links clickable

---

## 🆘 Troubleshooting

### Email not sending?
1. Check `.env` file has EMAIL_USER and EMAIL_APP_PASSWORD
2. Try `/health` endpoint first
3. Use preview endpoint to verify HTML
4. Check server logs for errors

### Placeholders not replacing?
1. Check spelling of placeholder in template vs data
2. Make sure data is in JSON body
3. Check component files exist

### Cannot access localhost:3000?
1. Make sure server is running: `node server.js`
2. Check terminal for error messages
3. Try accessing `/health` directly

### Gmail not accepting password?
1. Use App Password, not Gmail password
2. Ensure 2FA is enabled on Google account
3. Generate new App Password in Google Account

---

## 📚 More Info

- **Full Guide**: `CATEGORIES_GUIDE.md`
- **Code Examples**: `CATEGORY_EXAMPLES.js`
- **Architecture**: `CATEGORY_INTEGRATION_SUMMARY.md`
- **Visual Guide**: `CATEGORY_VISUAL_REFERENCE.md`

---

## 🚀 Ready?

1. Start server: `node server.js`
2. Test endpoint: `curl http://localhost:3000/health`
3. Preview email: `curl http://localhost:3000/preview-kyc-email ...`
4. Send email: `curl http://localhost:3000/send-kyc-email ...`
5. Check inbox! ✉️

**Happy emailing! 🎉**
