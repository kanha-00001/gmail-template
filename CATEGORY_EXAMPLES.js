/**
 * Category Email Examples
 * Demonstrates how to use each email category with different types
 */

// ========== KYC EMAIL EXAMPLES ==========

// Example 1: KYC Pending - Documents Required
const kycPendingExample = {
  to: "user@example.com",
  userName: "Rajesh Kumar",
  kycType: "pending",
  reason: "Your address proof is not clear enough. Please submit a clearer copy.",
  requiredDocuments: "ID Proof, Address Proof, PAN Card",
  ctaUrl: "https://safalmoney.com/kyc/upload",
  subject: "Action Required: Please Submit Clear Documents for KYC"
};

// Example 2: KYC Completed - Approved
const kycCompletedExample = {
  to: "priya@example.com",
  userName: "Priya Sharma",
  kycType: "completed",
  ctaUrl: "https://safalmoney.com/dashboard"
};

// Example 3: KYC Failed - Rejection
const kycFailedExample = {
  to: "anuj@example.com",
  userName: "Anuj Singh",
  kycType: "failed",
  reason: "Documents submitted appear to be photocopies. Original documents required.",
  ctaUrl: "https://safalmoney.com/kyc/resubmit"
};

// Example 4: KYC Reminder - Nudge
const kycReminderExample = {
  to: "amit@example.com",
  userName: "Amit Patel",
  kycType: "reminder",
  ctaUrl: "https://safalmoney.com/kyc/start"
};

// ========== ACCOUNT CREATION EMAIL EXAMPLES ==========

// Example 5: Account Successfully Created
const accountCreationExample = {
  to: "neha@example.com",
  userName: "Neha Gupta",
  accountId: "SAM-2024-001234",
  ctaUrl: "https://safalmoney.com/dashboard",
  subject: "Your Safal Money Account is Ready!"
};

// ========== EMAIL VERIFICATION EXAMPLES ==========

// Example 6: Email Verification with OTP
const emailVerificationOTPExample = {
  to: "vikram@example.com",
  userName: "Vikram Reddy",
  verificationCode: "123456",
  expiryTime: "10 minutes",
  ctaUrl: "https://safalmoney.com/verify?code=xyz789abc"
};

// Example 7: Email Verification with Link
const emailVerificationLinkExample = {
  to: "shreya@example.com",
  userName: "Shreya Desai",
  verificationLink: "https://safalmoney.com/email/verify/token-abc123xyz789",
  expiryTime: "24 hours",
  ctaUrl: "https://safalmoney.com/email/verify/token-abc123xyz789"
};

// ========== WELCOME EMAIL EXAMPLES ==========

// Example 8: Welcome Email
const welcomeEmailExample = {
  to: "arjun@example.com",
  userName: "Arjun Verma",
  investmentOptions: "Mutual Funds, Direct Stocks, Gold ETFs, International Funds",
  ctaUrl: "https://safalmoney.com/explore-investments"
};

// ========== ORDER PLACEMENT EMAIL EXAMPLES ==========

// Example 9: Order Placed - Pending Execution
const orderPlacedExample = {
  to: "mohan@example.com",
  userName: "Mohan Kumar",
  orderType: "placed",
  orderId: "ORD-2024-567890",
  investmentName: "Axis Bluechip Fund - Direct Growth",
  amount: "50000",
  units: "425.5",
  price: "117.50",
  orderDate: "2024-06-01",
  expectedDelivery: "2024-06-05",
  ctaUrl: "https://safalmoney.com/orders/view/ORD-2024-567890"
};

// Example 10: Order Completed - Successfully Executed
const orderCompletedExample = {
  to: "divya@example.com",
  userName: "Divya Patel",
  orderType: "completed",
  orderId: "ORD-2024-567890",
  investmentName: "Axis Bluechip Fund - Direct Growth",
  amount: "50000",
  units: "425.5",
  price: "117.50",
  orderDate: "2024-06-01",
  ctaUrl: "https://safalmoney.com/portfolio"
};

// ========== CURL COMMAND EXAMPLES ==========

const curlExamples = {
  kycPending: `
curl -X POST http://localhost:3000/send-kyc-email \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "user@example.com",
    "userName": "Rajesh Kumar",
    "kycType": "pending",
    "reason": "Your address proof is not clear enough",
    "requiredDocuments": "ID Proof, Address Proof, PAN Card",
    "ctaUrl": "https://safalmoney.com/kyc/upload"
  }'
  `,

  previewKYC: `
curl -X POST http://localhost:3000/preview-kyc-email \\
  -H "Content-Type: application/json" \\
  -d '{
    "userName": "Rajesh Kumar",
    "kycType": "pending",
    "reason": "Your address proof is not clear enough"
  }'
  `,

  accountCreation: `
curl -X POST http://localhost:3000/send-account-creation-email \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "neha@example.com",
    "userName": "Neha Gupta",
    "accountId": "SAM-2024-001234"
  }'
  `,

  emailVerification: `
curl -X POST http://localhost:3000/send-email-verification-email \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "vikram@example.com",
    "userName": "Vikram Reddy",
    "verificationCode": "123456",
    "verificationLink": "https://safalmoney.com/verify?code=xyz789",
    "expiryTime": "10 minutes"
  }'
  `,

  welcome: `
curl -X POST http://localhost:3000/send-welcome-email \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "arjun@example.com",
    "userName": "Arjun Verma",
    "investmentOptions": "Mutual Funds, Direct Stocks, Gold ETFs"
  }'
  `,

  orderPlaced: `
curl -X POST http://localhost:3000/send-order-placement-email \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "mohan@example.com",
    "userName": "Mohan Kumar",
    "orderType": "placed",
    "orderId": "ORD-2024-567890",
    "investmentName": "Axis Bluechip Fund - Direct Growth",
    "amount": "50000",
    "units": "425.5",
    "price": "117.50",
    "orderDate": "2024-06-01",
    "expectedDelivery": "2024-06-05"
  }'
  `,

  orderCompleted: `
curl -X POST http://localhost:3000/send-order-placement-email \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "divya@example.com",
    "userName": "Divya Patel",
    "orderType": "completed",
    "orderId": "ORD-2024-567890",
    "investmentName": "Axis Bluechip Fund - Direct Growth",
    "amount": "50000",
    "units": "425.5",
    "price": "117.50"
  }'
  `
};

// ========== POSTMAN COLLECTION EXAMPLES ==========

const postmanExamples = {
  description: "Import these examples into Postman for easy testing",
  
  kycPendingVariables: {
    email: "kanhiyagoyal2003@gmail.com",
    userName: "Test User",
    kycType: "pending",
    reason: "Documents need verification",
    status: "pending"
  },

  multipleKYCTypes: [
    { type: "pending", icon: "📋", title: "KYC Verification Pending" },
    { type: "completed", icon: "✅", title: "KYC Verification Complete" },
    { type: "failed", icon: "❌", title: "KYC Verification Failed" },
    { type: "reminder", icon: "⏰", title: "KYC Verification Reminder" }
  ]
};

// ========== INTEGRATION EXAMPLES ==========

/**
 * Example: Send KYC email with async/await
 */
async function sendKYCEmailExample() {
  try {
    const response = await fetch('http://localhost:3000/send-kyc-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: "user@example.com",
        userName: "Rajesh Kumar",
        kycType: "pending",
        reason: "Address proof needs clarification",
        ctaUrl: "https://safalmoney.com/kyc/upload"
      })
    });

    const result = await response.json();
    console.log('Email sent:', result);
  } catch (error) {
    console.error('Failed to send email:', error);
  }
}

/**
 * Example: Preview email before sending
 */
async function previewEmailExample() {
  try {
    const response = await fetch('http://localhost:3000/preview-kyc-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userName: "Rajesh Kumar",
        kycType: "pending",
        reason: "Address proof needs clarification"
      })
    });

    const result = await response.json();
    console.log('Email preview HTML:', result.html);
    // Save HTML to file or display in browser
  } catch (error) {
    console.error('Failed to preview email:', error);
  }
}

/**
 * Example: Send order email with all details
 */
async function sendOrderEmailExample() {
  try {
    const response = await fetch('http://localhost:3000/send-order-placement-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: "customer@example.com",
        userName: "John Doe",
        orderType: "placed",
        orderId: "ORD-2024-123456",
        investmentName: "HDFC Top 100 Fund - Direct Growth",
        amount: "100000",
        units: "850",
        price: "117.65",
        orderDate: new Date().toLocaleDateString(),
        expectedDelivery: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toLocaleDateString()
      })
    });

    const result = await response.json();
    console.log('Order email sent:', result);
  } catch (error) {
    console.error('Failed to send order email:', error);
  }
}

module.exports = {
  // KYC Examples
  kycPendingExample,
  kycCompletedExample,
  kycFailedExample,
  kycReminderExample,

  // Account Creation Example
  accountCreationExample,

  // Email Verification Examples
  emailVerificationOTPExample,
  emailVerificationLinkExample,

  // Welcome Example
  welcomeEmailExample,

  // Order Examples
  orderPlacedExample,
  orderCompletedExample,

  // CURL Examples
  curlExamples,

  // Postman Examples
  postmanExamples,

  // Integration Functions
  sendKYCEmailExample,
  previewEmailExample,
  sendOrderEmailExample
};
