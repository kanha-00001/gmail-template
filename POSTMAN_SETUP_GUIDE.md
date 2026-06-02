# 🚀 Postman Testing Guide - Complete Setup

## 📥 Step 1: Import Collection

### Option A: Import JSON File
1. Open Postman
2. Click **Import** button (top-left)
3. Select **Upload Files**
4. Choose: `Gmail_Email_API.postman_collection.json`
5. Click **Import**

### Option B: Manual Import
1. Click **File** → **Import**
2. Paste this URL:
   ```
   (after creating in Postman Cloud, use that URL)
   ```

---

## ⚙️ Step 2: Set Up Environment

### Create Environment Variables
1. Click **Environments** (left sidebar)
2. Click **Create New Environment**
3. Name it: `Local Dev`
4. Add these variables:

| Variable | Value |
|----------|-------|
| base_url | http://localhost:3000 |
| test_email | your-email@example.com |
| investor_name | Test User |
| folio_number | FL-12345 |

5. Click **Save**

### Select Environment
1. Top-right dropdown (next to Send button)
2. Select: `Local Dev`

---

## 🧪 Step 3: Running Requests

### 1. Health Check
1. Select request: **Health Check**
2. Click **Send**
3. Expected Response:
   ```json
   {
     "ok": true,
     "service": "gmail-html-mail-service"
   }
   ```

### 2. Preview Email (No Gmail Needed!)
1. Select: **Preview Lumpsum Email**
2. Click **Send**
3. Response shows complete HTML in "Body" tab
4. Click "Preview" button to see formatted email

### 3. Send Email
1. Update `{{test_email}}` variable with real email
2. Select: **Send Lumpsum Confirmation Email**
3. Click **Send**
4. Check your inbox!

---

## ✅ Step 4: Add Tests

### Copy Test Scripts
1. Open `POSTMAN_TEST_SCRIPTS.js`
2. Copy relevant test script

### Paste in Postman
1. Select any request
2. Click **Tests** tab
3. Paste the test script
4. Click **Send**
5. View results in **Test Results** tab

### Example Test Script for Preview
```javascript
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response contains HTML", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.html).to.include("<!DOCTYPE html>");
});

pm.test("Email contains investor name", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.html).to.include("Test User");
});
```

---

## 📚 Requests Included

### 1. **Health Check** ✓
- **Method:** GET
- **Purpose:** Verify server is running
- **No authentication needed**

### 2. **Preview Lumpsum Email** ✓
- **Method:** POST
- **Purpose:** See email HTML without sending
- **Perfect for:** UI testing, email design

### 3. **Preview Lumpsum Email (Minimal Data)** ✓
- **Method:** POST
- **Purpose:** Test with minimal fields
- **Perfect for:** Verify defaults work

### 4. **Send Lumpsum Confirmation Email** ⚠️
- **Method:** POST
- **Purpose:** Actually send email
- **Requires:** Gmail setup (.env file)

### 5. **Send Custom HTML Email** ✓
- **Method:** POST
- **Purpose:** Send any HTML email
- **Perfect for:** Custom emails

### 6. **Send Lumpsum Email (Minimal)** ⚠️
- **Method:** POST
- **Purpose:** Send with minimal data
- **Requires:** Gmail setup

### 7. **Preview with Custom Branding** ✓
- **Method:** POST
- **Purpose:** Test branding override
- **Perfect for:** Brand customization

### 8. **Preview with All Fields** ✓
- **Method:** POST
- **Purpose:** Test all possible fields
- **Perfect for:** Feature testing

---

## 🎯 Testing Workflows

### Workflow 1: Quick Test (2 minutes)
```
1. Health Check (GET)
   ✓ Verify server running
   
2. Preview Lumpsum Email (POST)
   ✓ Check email design
   
3. View in browser
   ✓ Verify styling
```

### Workflow 2: Full Feature Test (10 minutes)
```
1. Health Check
2. Preview - Minimal Data
3. Preview - Full Data
4. Preview - Custom Branding
5. Preview - All Fields
6. Send Email (with real Gmail setup)
7. Check inbox
```

### Workflow 3: Automated Collection Run
```
1. Click "..." next to collection
2. Select "Run Collection"
3. Select "Local Dev" environment
4. Click "Run"
5. View all results in Collection Runner
```

---

## 📊 Using Pre-request Scripts

### Set Dynamic Variables
Click **Pre-request Script** tab, add:

```javascript
// Generate unique folio number
var folio = "FL-" + Math.floor(Math.random() * 100000);
pm.environment.set("folio_number", folio);

// Set current timestamp
var now = new Date().toLocaleString();
pm.environment.set("test_timestamp", now);

console.log("Pre-request setup complete");
```

---

## 🔍 Debugging Tips

### View Request/Response Details
1. Click the request
2. Scroll to "Body" tab
3. See "Request" and "Response" sections
4. Expand for full details

### Check Console Output
1. Click **View** → **Show Postman Console**
2. Scroll to see all log messages
3. Look for errors in red

### Pretty Print JSON
1. Response tab → Format dropdown
2. Select "Pretty" (default)
3. Better readable format

### Save Response for Analysis
```javascript
// In Tests tab
var response = pm.response.json();
pm.collectionVariables.set("last_html", response.html);
```

---

## 🚀 Running Tests Automatically

### Collection Runner
1. Select collection in sidebar
2. Click "..." menu
3. Select "Run Collection"
4. Choose environment: "Local Dev"
5. Click "Run"
6. View results as they run
7. Summary at end

### Postman CLI (Newman)
```bash
# Install
npm install -g newman

# Run collection
newman run Gmail_Email_API.postman_collection.json \
  -e local-env.json

# Export results
newman run Gmail_Email_API.postman_collection.json \
  -e local-env.json \
  --reporters cli,json
```

---

## 📝 Request Templates

### Template 1: Minimal Email
```json
{
  "to": "{{test_email}}",
  "investorName": "Test User",
  "transactions": {
    "folio": "{{folio_number}}",
    "amount": "100000"
  }
}
```

### Template 2: Complete Email
```json
{
  "to": "{{test_email}}",
  "investorName": "Rajesh Kumar",
  "transactions": {
    "folio": "AUM-2026-FL-001234",
    "scheme": "AUM Growth Fund",
    "schemeTag": "SIF",
    "plan": "Direct",
    "option": "Growth",
    "amount": "10,00,000",
    "units": "12,345.67",
    "transactionDate": "24-Apr-2026",
    "distributor": "ABC Investment Solutions"
  }
}
```

### Template 3: Custom Branding
```json
{
  "investorName": "Test User",
  "brandName": "Your Company",
  "logoUrl": "https://your-logo.com/logo.png",
  "transactions": {
    "folio": "CUSTOM-001",
    "amount": "100000"
  }
}
```

---

## ⚠️ Troubleshooting

### "Connection refused" error
```
✓ Make sure server is running: npm start
✓ Check base_url is correct: http://localhost:3000
✓ Check port 3000 is not blocked
```

### "Cannot GET /health"
```
✓ Server not running
✓ Wrong port in base_url
✓ Check server.js is in correct directory
```

### Email not sending
```
✓ .env file not set up
✓ EMAIL_USER and EMAIL_APP_PASSWORD missing
✓ Gmail app password is incorrect
✓ Recipient email is invalid
```

### Response shows "undefined"
```
✓ Response is not JSON
✓ Server crashed
✓ Check console logs
```

---

## 💡 Pro Tips

### Tip 1: Keyboard Shortcuts
```
Cmd/Ctrl + E  → Environment selector
Cmd/Ctrl + B  → Sidebar toggle
Cmd/Ctrl + /  → Search
```

### Tip 2: Save Responses
1. Response tab → "Save Response" button
2. Choose format (JSON, XML, HTML)
3. Save to file for later analysis

### Tip 3: Compare Responses
1. Run same request twice
2. Copy response 1 to text editor
3. Copy response 2 to another tab
4. Use diff tool to compare

### Tip 4: Bulk Testing
1. Collection Runner (fastest)
2. Set multiple runs
3. Randomize variables
4. Generate report

### Tip 5: Monitor Performance
1. Tests tab → Add response time test
2. Track response times across runs
3. Identify performance regressions

---

## 📖 Quick Reference

| Need | How |
|------|-----|
| Test email preview | Use "Preview" requests (✓ no Gmail) |
| Send test email | Use "Send" requests (⚠️ needs Gmail) |
| Check design | Use "Preview" → View in browser |
| Test branding | Use "Custom Branding" request |
| Debug issue | View console + response body |
| Run all tests | Collection Runner |
| Automate tests | Newman CLI |
| Save response | Response tab → Save Response |

---

## 🎓 Next Steps

1. ✅ Import collection
2. ✅ Set up environment
3. ✅ Run Health Check
4. ✅ Preview an email
5. ✅ Add tests to requests
6. ✅ Run collection
7. ✅ Configure Gmail (optional)
8. ✅ Send test email

---

## 📚 Additional Resources

- **Main Docs:** README.md
- **API Reference:** MODULARIZATION_GUIDE.md
- **Testing Commands:** TESTING_GUIDE.md
- **Test Scripts:** POSTMAN_TEST_SCRIPTS.js
- **Architecture:** ARCHITECTURE.md

---

## 🎉 You're Ready!

Your Postman collection is ready to test all API endpoints. Start with:

1. **Health Check** - Verify server
2. **Preview Lumpsum Email** - See email design
3. **Send Lumpsum Email** - Send actual email (requires Gmail)

Happy testing! 🚀

---

**Questions?** Check TESTING_GUIDE.md or MODULARIZATION_GUIDE.md
