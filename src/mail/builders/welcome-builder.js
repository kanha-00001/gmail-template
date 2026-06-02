/**
 * Welcome Email Builder
 */

const { buildCategoryEmail } = require('../category-builder');

function buildWelcomeEmail(emailData) {
  const data = {
    emailTitle: 'Welcome to Safal Money | Start Investing Today',
    statusIcon: '👋',
    statusTitle: 'Welcome to Safal Money',
    statusSubtitle: 'Your investment journey starts here',
    bodyTitle: 'Welcome Aboard',
    bodyText: 'We\'re excited to have you join our community of smart investors. Explore our curated investment options and start building your wealth today.',
    firstName: emailData.firstName || (emailData.userName ? String(emailData.userName).split(/\s+/)[0] : 'User'),
    investorName: emailData.investorName || emailData.userName || 'User',
    emailAddress: emailData.emailAddress || emailData.userEmail || '',
    accountId: emailData.accountId || 'N/A',
    panNumber: emailData.panNumber || 'ABCDE1234F',
    riskProfile: emailData.riskProfile || 'Moderate',
    riskProfileTag: emailData.riskProfileTag || 'KYC VERIFIED',
    safalScore: emailData.safalScore || '78',
    recommendedSifAllocation: emailData.recommendedSifAllocation || '25',
    memberSince: emailData.memberSince || new Date().toLocaleDateString('en-IN'),
    dashboardVideoLink: emailData.dashboardVideoLink || 'https://safalmoney.com',
    appStoreLink: emailData.appStoreLink || 'https://apps.apple.com',
    playStoreLink: emailData.playStoreLink || 'https://play.google.com',
    ctaUrl: emailData.ctaUrl || 'https://safalmoney.com/invest',
    ctaText: emailData.ctaText || 'Explore Investments',
    brandName: 'Safal Money',
    supportEmail: 'support@safalmoney.com',
    supportPhone: '+91 89206 01487',
    ...emailData
  };

  return buildCategoryEmail('welcome', data);
}

module.exports = {
  buildWelcomeEmail
};
