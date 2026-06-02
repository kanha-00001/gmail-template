# Dynamic Email Event Usage

Use `buildLifecycleEmail(payload)` when another app needs a rendered HTML email, or call the API endpoints below when this service is running.

## Supported Event Types

- `accountCreation`
- `emailVerification`
- `kycRequired`
- `kycReminder`
- `kycCompleted`
- `kycFailed`
- `welcome`
- `orderPlaced`
- `orderCompleted`
- `monthlyDashboardUpdate`
- `lumpsumConfirmation`

## API

Preview without sending:

```http
POST /preview-template-email
Content-Type: application/json
```

Send through Gmail/Nodemailer:

```http
POST /send-template-email
Content-Type: application/json
```

## Example Payloads

KYC failure:

```json
{
  "eventType": "kycFailed",
  "to": "investor@example.com",
  "investorName": "Rajesh Kumar",
  "failureReason": "PAN name does not match the uploaded document.",
  "kyc": {
    "Application ID": "KYC-10292",
    "Submitted On": "18-May-2026",
    "Status": "Needs correction"
  },
  "ctaUrl": "https://aumfunds.com/kyc"
}
```

Welcome email:

```json
{
  "eventType": "welcome",
  "to": "investor@example.com",
  "investorName": "Rajesh Kumar",
  "ceoMessage": "Thank you for trusting AUM Funds. We built this platform to make high-conviction investing clearer and easier to act on.",
  "dashboardVideoUrl": "https://aumfunds.com/dashboard-walkthrough",
  "secondaryCtaUrl": "https://aumfunds.com/app",
  "profileSummary": [
    { "label": "Risk profile", "value": "Moderate" },
    { "label": "Goal", "value": "Long-term wealth creation" }
  ],
  "recommendations": [
    "Complete KYC to unlock order placement.",
    "Review recommended portfolios from your dashboard."
  ]
}
```

Monthly portfolio dashboard:

```json
{
  "eventType": "monthlyDashboardUpdate",
  "to": "investor@example.com",
  "investorName": "Rajesh Kumar",
  "portfolio": {
    "xirr": "13.2%",
    "gains": "INR 48,500",
    "dividendPayouts": "INR 2,400",
    "riskProfile": "Balanced",
    "holdings": [
      { "label": "AUM Aggressive Growth Fund", "value": "INR 8,40,000" },
      { "label": "AUM Income Opportunities Fund", "value": "INR 3,10,000" }
    ],
    "assetAllocation": [
      { "label": "Equity", "value": "62%" },
      { "label": "Debt", "value": "28%" },
      { "label": "Cash and equivalents", "value": "10%" }
    ]
  },
  "ctaUrl": "https://aumfunds.com/portfolio"
}
```

Order lifecycle:

```json
{
  "eventType": "orderPlaced",
  "to": "investor@example.com",
  "investorName": "Rajesh Kumar",
  "order": {
    "Order ID": "ORD-1001",
    "Order Type": "Lumpsum",
    "Amount": "INR 10,00,000",
    "Status": "Payment received"
  },
  "lifecycle": [
    { "title": "Placed", "description": "Order submitted successfully.", "status": "complete" },
    { "title": "Payment received", "description": "Funds received for processing.", "status": "active" },
    { "title": "Completed", "description": "Units allotted and statement generated.", "status": "pending" }
  ],
  "ctaUrl": "https://aumfunds.com/orders/ORD-1001"
}
```

## Custom Sections

For full control, pass `sections`. Supported section types are `card`, `metrics`, `list`, `timeline`, `info`, and `html`.

```json
{
  "eventType": "accountCreation",
  "investorName": "Rajesh Kumar",
  "sections": [
    {
      "type": "card",
      "title": "Profile Summary",
      "rows": [
        { "label": "Account ID", "value": "AUM-001" },
        { "label": "Risk Profile", "value": "Pending" }
      ]
    },
    {
      "type": "list",
      "title": "Suggested next actions",
      "items": ["Verify email", "Complete KYC", "Watch the dashboard walkthrough"]
    }
  ]
}
```
