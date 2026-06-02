/**
 * Email Verification Builder
 */

const { buildCategoryEmail } = require('../category-builder');

function buildEmailVerificationEmail(emailData) {
  const data = {
    emailTitle: 'Verify Your Email Address | Safal Money',
    statusIcon: '✉️',
    statusTitle: 'Verify Your Email',
    statusSubtitle: 'Click the button below to verify',
    bodyTitle: 'Verify Your Email Address',
    bodyText: 'Thank you for signing up! Please verify your email address to complete your registration.',
    investorName: emailData.investorName || emailData.userName || 'User',
    emailAddress: emailData.emailAddress || emailData.userEmail || '',
    otpCode: emailData.otpCode || emailData.verificationCode || '',
    verificationLink: emailData.verificationLink || '',
    verificationCode: emailData.verificationCode || '',
    expiryTime: emailData.expiryTime || '10 minutes',
    ctaUrl: emailData.verificationLink || emailData.ctaUrl || 'https://safalmoney.com/verify',
    ctaText: emailData.ctaText || 'Verify Email',
    brandName: 'Safal Money',
    supportEmail: 'support@safalmoney.com',
    supportPhone: '+91 89206 01487',
    ...emailData
  };

  return buildCategoryEmail('email-verification', data);
}

module.exports = {
  buildEmailVerificationEmail
};
