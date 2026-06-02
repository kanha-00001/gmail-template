/**
 * Account Creation Email Builder
 */

const { buildCategoryEmail } = require('../category-builder');

function buildAccountCreationEmail(emailData) {
  const data = {
    emailTitle: 'Account Created Successfully | Safal Money',
    statusIcon: '🎉',
    statusTitle: 'Account Created Successfully',
    statusSubtitle: 'Welcome to Safal Money',
    bodyTitle: 'Welcome to Safal Money',
    bodyText: 'Your account has been created successfully. Start your investment journey with us.',
    investorName: emailData.investorName || emailData.userName || 'User',
    firstName: emailData.firstName || (emailData.userName ? String(emailData.userName).split(/\s+/)[0] : 'User'),
    emailAddress: emailData.emailAddress || emailData.userEmail || '',
    mobileNumber: emailData.mobileNumber || emailData.phoneNumber || '+91 00000 00000',
    accountId: emailData.accountId || '',
    createdDate: emailData.createdDate || new Date().toLocaleDateString('en-IN'),
    ctaUrl: emailData.ctaUrl || 'https://safalmoney.com/login',
    ctaText: emailData.ctaText || 'Go to Dashboard',
    brandName: 'Safal Money',
    supportEmail: 'support@safalmoney.com',
    supportPhone: '+91 89206 01487',
    ...emailData
  };

  return buildCategoryEmail('account-creation', data);
}

module.exports = {
  buildAccountCreationEmail
};
