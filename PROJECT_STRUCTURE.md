# Project Structure - Complete Reference

## 📁 Directory Tree

```
gmail-template/ (workspace root)
│
├── 📄 package.json              ← Dependencies & scripts
├── 📄 server.js                 ← Express server & API endpoints
├── 📄 .env                      ← Environment variables (create this)
├── 📁 assets/                   ← Static assets
│   └── (images, fonts, etc.)
│
├── 📁 templates/                ← LEGACY (can be archived)
│   └── AUMFunds_Lumpsum_Confirmation.html  ← Original monolithic file
│
├── 📁 src/                      ← NEW MODULAR STRUCTURE
│   │
│   ├── 📁 config/               ← Configuration
│   │   └── 📄 email-config.js   ← Brand config & defaults
│   │
│   ├── 📁 mail/                 ← Email logic
│   │   ├── 📄 template-builder.js    ← Component composer (300 lines)
│   │   ├── 📄 email-service.js       ← Email sender (80 lines)
│   │   ├── 📄 examples.js            ← Usage examples (150 lines)
│   │   └── 📄 test.js                ← Test suite (200 lines)
│   │
│   ├── 📁 routes/               ← Routing (for future use)
│   │
│   └── 📁 templates/            ← Email templates
│       ├── 📄 layout.html       ← Main wrapper (15 lines)
│       ├── 📄 styles.html       ← All CSS (350 lines)
│       │
│       └── 📁 components/       ← Email components
│           ├── 📄 header.html           (5 lines)  - Logo & branding
│           ├── 📄 success-badge.html    (8 lines)  - Confirmation badge
│           ├── 📄 body.html             (5 lines)  - Greeting & intro
│           ├── 📄 transaction-card.html (5 lines)  - Transaction details
│           ├── 📄 info-box.html         (5 lines)  - Info section
│           ├── 📄 cta.html              (5 lines)  - Call-to-action
│           ├── 📄 support-strip.html    (4 lines)  - Support info
│           ├── 📄 disclaimer.html       (5 lines)  - Legal text
│           └── 📄 footer.html           (10 lines) - Footer
│
├── 📚 DOCUMENTATION
│   ├── 📄 README.md                        ← Main project README
│   ├── 📄 QUICKSTART.md                    ← Quick start (2 min)
│   ├── 📄 MODULARIZATION_GUIDE.md          ← Full API reference
│   ├── 📄 ARCHITECTURE.md                  ← Architecture & design
│   ├── 📄 MODULARIZATION_COMPLETE.md       ← What was done
│   └── 📄 PROJECT_STRUCTURE.md             ← This file
│
└── 📁 node_modules/            ← npm packages (auto-generated)
```

---

## 📊 Statistics

### Files Count
- **Components**: 9 files (~62 lines total)
- **Styles & Layout**: 2 files (~365 lines total)
- **Business Logic**: 4 files (~730 lines total)
- **Config**: 1 file (~80 lines)
- **Documentation**: 6 files
- **Total Code**: ~1,237 lines (organized & modular)

### By Category

#### 🎨 UI Components (src/templates/components/)
| File | Lines | Purpose |
|------|-------|---------|
| header.html | 5 | Logo & branding |
| success-badge.html | 8 | Confirmation badge |
| body.html | 5 | Greeting & intro |
| transaction-card.html | 5 | Investment details |
| info-box.html | 5 | Info box |
| cta.html | 5 | Call-to-action button |
| support-strip.html | 4 | Support contacts |
| disclaimer.html | 5 | Legal disclaimer |
| footer.html | 10 | Footer section |
| **Subtotal** | **52** | |

#### 🎨 Shared UI (src/templates/)
| File | Lines | Purpose |
|------|-------|---------|
| styles.html | ~350 | All CSS |
| layout.html | 15 | Main wrapper |
| **Subtotal** | **~365** | |

#### ⚙️ Business Logic (src/mail/)
| File | Lines | Purpose |
|------|-------|---------|
| template-builder.js | ~300 | Component composer |
| email-service.js | ~80 | Email sender |
| examples.js | ~150 | Usage examples |
| test.js | ~200 | Test suite |
| **Subtotal** | **~730** | |

#### 🔧 Configuration (src/config/)
| File | Lines | Purpose |
|------|-------|---------|
| email-config.js | ~80 | Brand & defaults |
| **Subtotal** | **~80** | |

#### 📚 Documentation
| File | Purpose |
|------|---------|
| README.md | Main project readme |
| QUICKSTART.md | Get started in 2 minutes |
| MODULARIZATION_GUIDE.md | Full API reference |
| ARCHITECTURE.md | Architecture & design |
| MODULARIZATION_COMPLETE.md | What was done |
| PROJECT_STRUCTURE.md | This file |

---

## 🗺️ Module Dependencies

```
server.js
├─→ emailService (src/mail/email-service.js)
│   ├─→ nodemailer (npm)
│   └─→ template-builder.js
│       └─→ fs (node core)
│
├─→ template-builder (src/mail/template-builder.js)
│   ├─→ fs (node core)
│   └─→ path (node core)
│
└─→ dotenv (npm)
    └─→ .env file

express.js (npm)
├─→ server.js
└─→ Built-in routing

nodemailer (npm)
├─→ email-service.js
└─→ Gmail API
```

---

## 📝 File Purposes

### Core Server
- **server.js** - Express app, API endpoints, request handling

### Configuration
- **.env** - Environment variables (EMAIL_USER, PASSWORD, etc.)
- **src/config/email-config.js** - Brand config, defaults, constants

### Email Components
- **src/templates/components/*.html** - Individual email sections (9 files)
- **src/templates/styles.html** - All CSS styling
- **src/templates/layout.html** - Main HTML wrapper & structure

### Email Logic
- **src/mail/template-builder.js** - Loads components, replaces placeholders, builds final HTML
- **src/mail/email-service.js** - Initializes transporter, sends emails
- **src/mail/examples.js** - Usage examples for developers
- **src/mail/test.js** - Test suite for validation

### Documentation
- **README.md** - Project overview & features
- **QUICKSTART.md** - Get started in 2 minutes
- **MODULARIZATION_GUIDE.md** - Complete API reference
- **ARCHITECTURE.md** - System design & data flow
- **MODULARIZATION_COMPLETE.md** - What was done
- **PROJECT_STRUCTURE.md** - This file

---

## 🔄 Data Flow

```
API Request
    ↓
server.js (endpoint handler)
    ↓
emailService.sendLumpsumConfirmationEmail()
    ↓
template-builder.buildLumpsumConfirmationEmail()
    ├─→ loadComponent('header')
    ├─→ loadComponent('success-badge')
    ├─→ generateTransactionRows()
    ├─→ loadComponent('transaction-card')
    ├─→ replacePlaceholders()
    ├─→ loadComponent('footer')
    └─→ ...other components...
    ↓
Complete HTML
    ↓
nodemailer.sendMail() OR return HTML for preview
```

---

## 🎯 How to Navigate

### Want to...
- **Get started quickly?** → Read `QUICKSTART.md`
- **Understand the API?** → Read `MODULARIZATION_GUIDE.md`
- **See architecture?** → Read `ARCHITECTURE.md`
- **Use in code?** → See `src/mail/examples.js`
- **Verify it works?** → Run `node src/mail/test.js`
- **Change branding?** → Edit `src/config/email-config.js`
- **Change email design?** → Edit `src/templates/components/*`
- **Change email logic?** → Edit `src/mail/template-builder.js`

---

## 🚀 Quick Commands

```bash
# Install dependencies
npm install

# Start server
npm start

# Development mode (watch files)
npm run dev

# Run tests
node src/mail/test.js

# Run examples
node src/mail/examples.js

# Preview email (in browser after server starts)
curl -X POST http://localhost:3000/preview-lumpsum-confirmation \
  -H "Content-Type: application/json" \
  -d '{"investorName": "Test"}'
```

---

## 📦 Deliverables

✅ **9 Email Components** - Modular, reusable, focused
✅ **2 Shared Templates** - Styles & layout
✅ **4 Utility Modules** - Builder, service, examples, tests
✅ **1 Config File** - Centralized brand/defaults
✅ **1 Server** - Express with 4 API endpoints
✅ **6 Documentation Files** - Comprehensive guides
✅ **Full Test Suite** - Validation & verification
✅ **Usage Examples** - 6 different scenarios

**Total**: ~1,200 lines of organized, production-ready code

---

## ✨ What Changed

### Before ❌
- 1 monolithic HTML file (500+ lines)
- Hard to customize
- Hard to reuse
- Difficult to test
- Not scalable

### After ✅
- 9 focused components
- Easy to customize
- Highly reusable
- Fully testable
- Production-ready
- Well-documented
- Team-friendly

---

## 🎓 Next Steps

1. Read `QUICKSTART.md` for immediate guidance
2. Run `node src/mail/test.js` to verify setup
3. Run `node src/mail/examples.js` to see examples
4. Start server: `npm start`
5. Test endpoints with curl or Postman
6. Customize components for your brand
7. Add new email types

---

**Ready to use!** 🚀 Start with: `npm install && npm start`
