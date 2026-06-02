# Gmail HTML Mail Service - Modular Email System

A professional Node.js + Express + Nodemailer service for sending responsive HTML emails with a fully modularized component architecture.

## ✨ Features

- 📦 **Modular Components** - 9 independent, reusable email components
- 🎨 **Easy Customization** - Edit components without affecting others
- 📧 **Multiple Email Types** - Easily add new email templates
- 🧪 **Testable** - Full test suite included
- 🚀 **Production-Ready** - Professional code structure
- 📚 **Well-Documented** - 4 comprehensive guides
- 🔄 **Reusable** - Share components across email types

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| [QUICKSTART.md](QUICKSTART.md) | Get running in 2 minutes |
| [MODULARIZATION_GUIDE.md](MODULARIZATION_GUIDE.md) | Complete API & usage guide |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Visual architecture & data flow |
| [MODULARIZATION_COMPLETE.md](MODULARIZATION_COMPLETE.md) | What was done & next steps |

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

```bash
cat > .env << EOF
EMAIL_USER=your_email@gmail.com
EMAIL_APP_PASSWORD=your_16_char_google_app_password
DEFAULT_TO=your_email@gmail.com
FROM_NAME=AUM Funds
PORT=3000
EOF
```

> **Getting Gmail App Password?** [Follow this guide](https://support.google.com/accounts/answer/185833)

### 3. Start Server

```bash
npm start
```

Server runs on `http://localhost:3000`

### 4. Test It!

```bash
# Preview email (no Gmail required)
curl -X POST http://localhost:3000/preview-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{"investorName": "Test User"}'

# Or run examples
node src/mail/examples.js

# Or run test suite
node src/mail/test.js
```

## 📦 Project Structure

```
gmail-template/
├── src/
│   ├── config/
│   │   └── email-config.js           # Brand configuration
│   ├── mail/
│   │   ├── template-builder.js       # Component composer
│   │   ├── email-service.js          # Email sender
│   │   ├── examples.js               # Usage examples
│   │   └── test.js                   # Test suite
│   ├── routes/                       # (For future use)
│   └── templates/
│       ├── components/               # Email components
│       │   ├── header.html
│       │   ├── success-badge.html
│       │   ├── body.html
│       │   ├── transaction-card.html
│       │   ├── info-box.html
│       │   ├── cta.html
│       │   ├── support-strip.html
│       │   ├── disclaimer.html
│       │   └── footer.html
│       ├── layout.html               # Main wrapper
│       └── styles.html               # All CSS
├── server.js                         # Main Express server
├── package.json
├── .env                              # Configuration
├── QUICKSTART.md                     # Quick start guide
├── MODULARIZATION_GUIDE.md           # Full documentation
├── ARCHITECTURE.md                   # Architecture guide
└── README.md                         # This file
```

## 🔌 API Endpoints

### Send Lumpsum Confirmation Email

**POST** `/send-lumpsum-confirmation`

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
      "units": "1,234.56"
    }
  }'
```

### Preview Email (No Sending)

**POST** `/preview-lumpsum-confirmation`

```bash
curl -X POST http://localhost:3000/preview-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{"investorName": "Test"}'
```

Returns HTML for browser preview.

### Send Custom HTML Email

**POST** `/send-email`

```bash
curl -X POST http://localhost:3000/send-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "recipient@example.com",
    "subject": "My Subject",
    "html": "<h1>Hello</h1>"
  }'
```

### Health Check

**GET** `/health`

```bash
curl http://localhost:3000/health
```

## 🎨 Customization

### Change Branding

Edit `src/config/email-config.js`:

```javascript
const BRAND_CONFIG = {
  name: 'Your Company',
  logoUrl: 'https://your-logo.com/logo.png',
  tagline: 'Your tagline here'
};
```

### Edit Components

Components are in `src/templates/components/`:
- `header.html` - Logo & branding
- `success-badge.html` - Confirmation badge  
- `body.html` - Greeting & intro
- `transaction-card.html` - Details table
- `info-box.html` - Info section
- `cta.html` - Call-to-action button
- `support-strip.html` - Support info
- `disclaimer.html` - Legal text
- `footer.html` - Footer

### Add New Email Type

1. Create components in `src/templates/components/your-email-type/`
2. Create builder in `src/mail/your-email-type-builder.js`
3. Add endpoint in `server.js`

See [MODULARIZATION_GUIDE.md](MODULARIZATION_GUIDE.md) for details.

## 🧪 Testing

### Run Test Suite

```bash
node src/mail/test.js
```

Tests component loading, placeholder replacement, dynamic content generation, and full email building.

### Run Examples

```bash
node src/mail/examples.js
```

Generates 6 different email examples, one saved to `test-email-output.html`.

### Manual Testing

1. Use `/preview-lumpsum-confirmation` to see HTML
2. Open returned HTML in browser
3. Check styling & layout
4. Verify all placeholders are replaced

## 💻 Development

### Edit Components

```bash
nano src/templates/components/header.html
```

### Test Changes

```bash
node src/mail/examples.js
# Then open test-email-output.html in browser
```

### Run Server in Watch Mode

```bash
npm run dev
```

## 📖 Learning Resources

- **Just Starting?** → Read [QUICKSTART.md](QUICKSTART.md)
- **Need API Details?** → See [MODULARIZATION_GUIDE.md](MODULARIZATION_GUIDE.md)
- **Want Architecture?** → Check [ARCHITECTURE.md](ARCHITECTURE.md)
- **See Examples?** → Run `node src/mail/examples.js`

## ✅ What's New (Modularized)

✨ **Before**: 1 monolithic HTML file (~500 lines)

✨ **After**: 
- 9 reusable components
- Organized file structure
- Configuration-driven defaults
- Full test suite
- 4 documentation files
- Production-ready code

See [MODULARIZATION_COMPLETE.md](MODULARIZATION_COMPLETE.md) for details.

## 🆘 Troubleshooting

### "Cannot find module" error
```bash
npm install
```

### Gmail not working
1. Generate [App Password](https://myaccount.google.com/apppasswords)
2. Check `.env` file
3. Verify environment variables are set

### Components not loading
- Check file names (case-sensitive on Linux/Mac)
- Verify paths in `src/mail/template-builder.js`

### CSS not showing
- CSS is embedded inline (normal)
- Open HTML file directly to see styling

## 📝 Scripts

```bash
npm start              # Start server
npm run dev            # Start with watch mode
node src/mail/test.js  # Run tests
node src/mail/examples.js  # Run examples
```

## 📦 Dependencies

- **express** - Web server
- **nodemailer** - Email sending
- **dotenv** - Environment config

## 🎯 Next Steps

1. ✅ Read [QUICKSTART.md](QUICKSTART.md)
2. ✅ Run test suite: `node src/mail/test.js`
3. ✅ Customize components for your brand
4. ✅ Add more email templates
5. ✅ Integrate with your application

## 📄 License

MIT

## 🤝 Contributing

Feel free to extend this system:
- Add new email components
- Create new email templates
- Improve documentation
- Add database integration

---

**Questions?** See [QUICKSTART.md](QUICKSTART.md) or [MODULARIZATION_GUIDE.md](MODULARIZATION_GUIDE.md)

**Ready to start?** Run `npm install && npm start`

---

**Version**: 1.0.0 (Modularized)  
**Last Updated**: April 24, 2026

```

Health check:

```bash
curl http://localhost:3000/health
```

## 2) Template file used

The service includes your exact template at:

`templates/AUMFunds_Lumpsum_Confirmation.html`

## 3) Send HTML email

Endpoint: `POST /send-email`

Sample request:

```bash
curl -X POST http://localhost:3000/send-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "your_personal_email@gmail.com",
    "subject": "Test HTML email",
    "html": "<h1>Hello</h1><p>This came from Node service.</p>"
  }'
```

If `to` is not passed, it sends to `DEFAULT_TO`.

Use your saved template from the same endpoint:

```bash
curl -X POST http://localhost:3000/send-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "your_personal_email@gmail.com",
    "subject": "Investment Confirmation",
    "useTemplate": true
  }'
```

Or use the dedicated endpoint:

```bash
curl -X POST http://localhost:3000/send-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{
    "to": "your_personal_email@gmail.com",
    "subject": "Investment Confirmation - AUM Funds"
  }'
```

## 4) Generate Google App Password (required for Nodemailer)

Google blocks normal account passwords for SMTP. Use an **App Password**:

1. Open Google Account: `https://myaccount.google.com/`
2. Go to **Security**.
3. Turn on **2-Step Verification** (required).
4. After enabling 2FA, go to: `https://myaccount.google.com/apppasswords`
5. In App passwords:
   - Select app: `Mail`
   - Select device: `Other` (enter name like `NodeMailer Service`)
6. Click **Generate**.
7. Copy the 16-character password.
8. Put it in `.env` as `EMAIL_APP_PASSWORD` (without spaces).

## Notes

- `EMAIL_USER` must be the same Gmail account that generated the app password.
- Do not commit `.env` to git.
- If sending fails, verify:
  - 2-Step Verification is enabled
  - App Password is correct
  - Gmail address is correct
