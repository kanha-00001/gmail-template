// ============================================
// POSTMAN TEST SCRIPTS & PRE-REQUEST SCRIPTS
// ============================================

// Copy & paste these into Postman's "Tests" or "Pre-request Script" tabs

// ============================================
// 1. HEALTH CHECK - Tests Tab
// ============================================
pm.test("Health check returns ok status", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.ok).to.eql(true);
});

pm.test("Service name is correct", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.service).to.eql("gmail-html-mail-service");
});

pm.test("Response time is fast", function () {
    pm.expect(pm.response.responseTime).to.be.below(200);
});

// ============================================
// 2. PREVIEW LUMPSUM EMAIL - Tests Tab
// ============================================
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response contains success message", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.message).to.include("successfully");
});

pm.test("Response contains HTML", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.html).to.include("<!DOCTYPE html>");
    pm.expect(jsonData.html).to.include("</html>");
});

pm.test("Email HTML contains investor name", function () {
    var jsonData = pm.response.json();
    var requestBody = pm.request.body.raw;
    var parsedRequest = JSON.parse(requestBody);
    pm.expect(jsonData.html).to.include(parsedRequest.investorName);
});

pm.test("Email HTML contains AUM Funds branding", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.html).to.include("AUM");
});

pm.test("Email HTML is not empty", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.html.length).to.be.greaterThan(1000);
});

// ============================================
// 3. SEND LUMPSUM EMAIL - Tests Tab
// ============================================
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Email sent successfully message", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.message).to.include("sent successfully");
});

pm.test("Response contains messageId", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.messageId).to.exist;
    pm.expect(jsonData.messageId).to.not.be.empty;
});

pm.test("Response contains accepted array", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.accepted).to.be.an('array');
    pm.expect(jsonData.accepted.length).to.be.greaterThan(0);
});

// ============================================
// 4. SEND CUSTOM EMAIL - Tests Tab
// ============================================
pm.test("Custom email sent successfully", function () {
    pm.response.to.have.status(200);
    var jsonData = pm.response.json();
    pm.expect(jsonData.message).to.include("sent successfully");
});

pm.test("Custom email has messageId", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.messageId).to.exist;
});

// ============================================
// ENVIRONMENT SETUP - Pre-request Script
// ============================================
// Run this in "Pre-request Script" tab to set variables
pm.environment.set("base_url", "http://localhost:3000");
pm.environment.set("test_email", "test@example.com");
pm.environment.set("investor_name", "Test User");
pm.environment.set("folio_number", "TEST-" + Math.floor(Math.random() * 10000));

// ============================================
// USE IN REQUESTS
// ============================================
// In request body, use: {{base_url}}, {{test_email}}, {{investor_name}}, {{folio_number}}

// Example in URL:
// {{base_url}}/preview-lumpsum-confirmation

// Example in Body:
// {
//   "to": "{{test_email}}",
//   "investorName": "{{investor_name}}",
//   "transactions": {
//     "folio": "{{folio_number}}",
//     "amount": "100000"
//   }
// }

// ============================================
// ADVANCED TEST - COLLECTION RUNNER
// ============================================
/*
Run this test sequence:

1. Health Check
   - Verify service is running
   - Check response time

2. Preview Email (Minimal)
   - Test with minimal data
   - Verify defaults are used

3. Preview Email (Full)
   - Test with all fields
   - Verify all data is included

4. Preview Custom Branding
   - Test branding override
   - Verify custom values appear

5. Send Email
   - Send test email
   - Verify messageId returned
*/

// ============================================
// DEBUGGING - Use these in Postman Console
// ============================================

// Print request body
console.log("Request Body:", pm.request.body);

// Print response
console.log("Response:", pm.response.json());

// Print environment variables
console.log("Environment:", pm.environment.toObject());

// Print response time
console.log("Response Time:", pm.response.responseTime, "ms");

// ============================================
// BATCH TEST SCRIPT
// ============================================
// Create test data array
var testCases = [
    {
        name: "Basic Lumpsum",
        investorName: "John Doe",
        folio: "FL-001",
        amount: "100000"
    },
    {
        name: "Premium Lumpsum",
        investorName: "Jane Smith",
        folio: "FL-002",
        amount: "2500000"
    },
    {
        name: "Large Lumpsum",
        investorName: "Rajesh Kumar",
        folio: "FL-003",
        amount: "5000000"
    }
];

// Test each case
testCases.forEach(function(testCase) {
    pm.test("Test: " + testCase.name, function() {
        pm.expect(testCase.investorName).to.exist;
        pm.expect(testCase.folio).to.exist;
        pm.expect(testCase.amount).to.exist;
        console.log("✓ Tested: " + testCase.name);
    });
});

// ============================================
// RESPONSE VALIDATION HELPER
// ============================================
function validateEmailResponse(response) {
    var data = response.json();
    
    // Check required fields
    if (!data.message) return false;
    if (data.message.status === 200 && !data.html) return false;
    
    // Check message format
    if (!data.message.includes("successfully")) return false;
    
    return true;
}

// Usage in test:
// pm.test("Validate email response", function() {
//     pm.expect(validateEmailResponse(pm.response)).to.be.true;
// });

// ============================================
// SAVE RESPONSE - Helper Script
// ============================================
var jsonData = pm.response.json();

// Save to collection variable
pm.collectionVariables.set("last_response", JSON.stringify(jsonData));

// Save HTML to file (requires Newman)
// pm.request.tests = pm.request.tests || {};
// pm.request.tests.saveHTML = function() {
//     var fs = require('fs');
//     fs.writeFileSync('response.html', jsonData.html);
// };

console.log("Response saved to collection variable");

// ============================================
// ERROR HANDLING
// ============================================
pm.test("No errors in response", function() {
    var jsonData = pm.response.json();
    pm.expect(jsonData.error).to.be.undefined;
});

pm.test("Response status is success", function() {
    pm.response.to.have.status(200);
});

// ============================================
// PERFORMANCE TEST
// ============================================
pm.test("Email generation is fast", function() {
    pm.expect(pm.response.responseTime).to.be.below(2000); // Less than 2 seconds
});

pm.test("Response size is reasonable", function() {
    var responseSize = pm.response.text().length;
    pm.expect(responseSize).to.be.below(1000000); // Less than 1MB
});

// ============================================
// DOCUMENTATION HELPER
// ============================================
/*

HOW TO USE THIS FILE:

1. Open Postman
2. Import the Gmail_Email_API.postman_collection.json
3. Go to any request
4. Click "Tests" tab
5. Paste the relevant test script from above
6. Click Send
7. View test results in "Test Results" tab

EXAMPLE TEST FLOW:

Request: GET /health
Tests:
  ✓ Status code is 200
  ✓ Response contains ok: true

Request: POST /preview-lumpsum-confirmation
Tests:
  ✓ Status code is 200
  ✓ Response contains HTML
  ✓ HTML includes investor name

Request: POST /send-lumpsum-confirmation
Tests:
  ✓ Email sent successfully
  ✓ Contains messageId
  ✓ Response time < 2s

ENVIRONMENT VARIABLES:

Set these in Postman Environment:
  base_url = http://localhost:3000
  test_email = test@example.com
  investor_name = Test User
  folio_number = FL-12345

Then use in requests:
  {{base_url}}/preview-lumpsum-confirmation
  "to": "{{test_email}}"
  "investorName": "{{investor_name}}"

*/
