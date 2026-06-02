# 🔧 Gmail Email - Troubleshooting Guide

## ❌ Error: "connect ETIMEDOUT 192.33.14.30:465"

This error means Gmail SMTP connection is failing. Here's how to fix it:

---

## ✅ Solution: Set Up Gmail App Password (Complete Steps)

### Step 1: Enable 2-Factor Authentication on Gmail
1. Go to: https://myaccount.google.com/
2. Click **Security** (left sidebar)
3. Enable **2-Step Verification** if not already enabled
4. Follow the prompts

### Step 2: Generate App Password
1. Go back to: https://myaccount.google.com/security
2. Scroll down to **App passwords** (bottom)
3. Select:
   - Device: **Windows Computer** (or your device)
   - App: **Mail**
4. Click **Generate**
5. Copy the **16-character password**

### Step 3: Update .env File
Replace your app password in `.env`:

```env
PORT=3000
EMAIL_USER=kanhiyagoyal2003@gmail.com
EMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx
DEFAULT_TO=morbiusone2003@gmail.com
FROM_NAME=kanha
```

**Important:** Use the 16-character password Google gave you, including spaces.

### Step 4: Restart Server
```bash
npm start
```

### Step 5: Try Again
Run the Postman request again.

---

## 🔍 Verify Your Setup

Run this to test connection (in terminal):

```bash
npm start
```

Then try this curl command:
```bash
curl -X POST http://localhost:3000/send-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{"investorName": "Test", "transactions": {"folio": "FL-001", "amount": "100000"}}'
```

If you see: `"message": "Lumpsum confirmation email sent successfully"` → ✅ **Working!**

---

## 📋 Quick Checklist

- [ ] 2FA enabled on Gmail account
- [ ] App password generated (16 characters)
- [ ] .env file has correct EMAIL_APP_PASSWORD
- [ ] EMAIL_USER is correct
- [ ] Server restarted after updating .env
- [ ] Port 587 is not blocked by firewall

---

## 🚨 Common Issues

### Issue 1: "Invalid login credentials"
**Solution:** 
- Verify app password is correct (copy from Google, not typed)
- Check EMAIL_USER is correct email address
- Regenerate app password if unsure

### Issue 2: "Less secure app access" error
**Solution:**
- Use App Password (not regular password)
- Verify 2FA is enabled
- App passwords only work with 2FA

### Issue 3: Still getting timeout after all steps
**Solution:**
- Wait 5 minutes (Gmail may need time to activate)
- Clear .env, restart, and try again
- Check if company firewall blocks port 587

### Issue 4: "SMTP Error: Could not connect to host"
**Solution:**
- Restart server
- Check internet connection
- Check .env file is saved properly

---

## ✅ Test It Works

### Step 1: Send to yourself
```bash
curl -X POST http://localhost:3000/send-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{
    "to": "kanhiyagoyal2003@gmail.com",
    "investorName": "Test User",
    "transactions": {"folio": "FL-001", "amount": "100000"}
  }'
```

### Step 2: Check response
Should show:
```json
{
  "message": "Lumpsum confirmation email sent successfully.",
  "messageId": "<...@mail.gmail.com>",
  "accepted": ["kanhiyagoyal2003@gmail.com"]
}
```

### Step 3: Check your email
Open Gmail inbox - you should receive the investment confirmation email! 📧

---

## 🎯 Your Current Setup

```
Gmail: kanhiyagoyal2003@gmail.com
App Password: disannlzrtoyrsjg (if this is real, regenerate it!)
Default Recipient: morbiusone2003@gmail.com
```

⚠️ **WARNING:** If you posted real credentials, regenerate the app password immediately!

---

## 📞 Need More Help?

### Check Gmail Security Settings
1. https://myaccount.google.com/security
2. Look for "App passwords" section
3. Verify it shows "Mail" and "Windows Computer"

### Verify .env File
```bash
cat .env
```

Should show your correct email and app password.

### Check Server Logs
When sending, watch terminal for any error messages.

---

## 🎉 Success!

Once you see the message "Email sent successfully" in Postman, you're ready to:

1. Send to real people in `.to` field
2. Customize email content
3. Scale to bulk emails

---

## 📚 Reference

- Gmail App Passwords: https://myaccount.google.com/apppasswords
- Gmail Security: https://myaccount.google.com/security
- Nodemailer Gmail: https://nodemailer.com/smtp/gmail/

**Follow these steps exactly and it will work! 💪**
