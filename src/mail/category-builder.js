const fs = require('fs');
const path = require('path');

const CATEGORY_TEMPLATES_DIR = path.join(__dirname, '..', 'templates', 'categories');
const EMAIL_ASSET_CDN_BASE_URL = (process.env.EMAIL_ASSET_CDN_BASE_URL || 'https://d2n9de8t0hynd.cloudfront.net').replace(/\/+$/, '');

const CATEGORY_TEMPLATE_MAP = {
  'account-creation': 'default.html',
  'email-verification': 'default.html',
  kyc: {
    pending: 'pending.html',
    reminder: 'reminder.html',
    completed: 'completed.html',
    failed: 'failed.html'
  },
  welcome: 'default.html',
  'order-placement': {
    placed: 'placed.html',
    completed: 'completed.html'
  }
};

function replacePlaceholders(content, data) {
  return content.replace(/{{(.*?)}}/g, (_match, key) => {
    const value = data && data[key.trim()];
    return value === undefined || value === null ? '' : String(value);
  });
}

function loadTemplate(templatePath) {
  return fs.readFileSync(templatePath, 'utf8');
}

function replaceAssetUrls(html) {
  return html.replace(/src=(["'])(?:\.\.\/)?assets\/icons\/([^"']+)\1/g, (_match, quote, fileName) => {
    return `src=${quote}${EMAIL_ASSET_CDN_BASE_URL}/${fileName}${quote}`;
  });
}

function buildReferenceData(emailData) {
  const investorName = emailData.investorName || emailData.userName || 'User';
  const emailAddress = emailData.emailAddress || emailData.userEmail || emailData.to || '';
  const firstName = emailData.firstName || String(investorName).split(/\s+/)[0] || 'User';
  const createdDate = emailData.createdDate || new Date().toLocaleDateString('en-IN');

  return {
    investorName,
    firstName,
    emailAddress,
    accountId: emailData.accountId || 'SM-000001',
    mobileNumber: emailData.mobileNumber || '+91 90000 00000',
    createdDate,
    panNumber: emailData.panNumber || 'XXXXX0000X',
    riskProfile: emailData.riskProfile || 'Moderate',
    riskProfileTag: emailData.riskProfileTag || 'BALANCED',
    safalScore: emailData.safalScore || '75',
    recommendedSifAllocation: emailData.recommendedSifAllocation || '10',
    memberSince: emailData.memberSince || createdDate,
    dashboardVideoLink: emailData.dashboardVideoLink || 'https://safalmoney.com',
    appStoreLink: emailData.appStoreLink || 'https://safalmoney.com',
    playStoreLink: emailData.playStoreLink || 'https://safalmoney.com',
    otpCode: emailData.otpCode || emailData.verificationCode || '123456',
    verificationLink: emailData.verificationLink || emailData.ctaUrl || 'https://safalmoney.com/verify',
    registrationDate: emailData.registrationDate || createdDate,
    uploadedCount: emailData.uploadedCount || '0',
    panStatus: emailData.panStatus || 'pending',
    aadhaarStatus: emailData.aadhaarStatus || 'pending',
    bankStatus: emailData.bankStatus || 'pending',
    photoStatus: emailData.photoStatus || 'pending',
    panStatusLabel: emailData.panStatusLabel || 'Pending',
    aadhaarStatusLabel: emailData.aadhaarStatusLabel || 'Pending',
    bankStatusLabel: emailData.bankStatusLabel || 'Pending',
    photoStatusLabel: emailData.photoStatusLabel || 'Pending',
    verifiedDate: emailData.verifiedDate || createdDate,
    startDate: emailData.startDate || createdDate,
    daysPending: emailData.daysPending || '0',
    panKycDesc: emailData.panKycDesc || 'PAN verification in progress',
    aadhaarKycDesc: emailData.aadhaarKycDesc || 'Aadhaar verification in progress',
    bankKycDesc: emailData.bankKycDesc || 'Bank account verification in progress',
    photoKycDesc: emailData.photoKycDesc || 'Photo verification in progress',
    panKycStatus: emailData.panKycStatus || 'pending',
    aadhaarKycStatus: emailData.aadhaarKycStatus || 'pending',
    bankKycStatus: emailData.bankKycStatus || 'pending',
    photoKycStatus: emailData.photoKycStatus || 'pending',
    panKycStatusLabel: emailData.panKycStatusLabel || 'Pending',
    aadhaarKycStatusLabel: emailData.aadhaarKycStatusLabel || 'Pending',
    bankKycStatusLabel: emailData.bankKycStatusLabel || 'Pending',
    photoKycStatusLabel: emailData.photoKycStatusLabel || 'Pending',
    kycApprovedDate: emailData.kycApprovedDate || createdDate,
    kycReferenceNo: emailData.kycReferenceNo || 'KYC-REF-0001',
    ckycNumber: emailData.ckycNumber || 'CKYC000000000',
    kycFailedDate: emailData.kycFailedDate || createdDate,
    failureCode: emailData.failureCode || 'KYC-REVIEW',
    attemptsRemaining: emailData.attemptsRemaining || '3',
    panFailReasonHtml: emailData.panFailReasonHtml || '',
    aadhaarFailReasonHtml: emailData.aadhaarFailReasonHtml || '',
    bankFailReasonHtml: emailData.bankFailReasonHtml || '',
    photoFailReasonHtml: emailData.photoFailReasonHtml || '',
    schemeName: emailData.schemeName || emailData.investmentName || 'Safal Money Investment',
    amcName: emailData.amcName || 'Safal Money',
    planType: emailData.planType || 'Direct',
    growthOrDividend: emailData.growthOrDividend || 'Growth',
    fundType: emailData.fundType || 'SIF',
    fundTypeClass: emailData.fundTypeClass || 'sif',
    orderType: emailData.orderType || 'placed',
    orderTypeClass: emailData.orderTypeClass || (emailData.orderType === 'completed' ? 'executed' : 'placed'),
    orderAmountOrUnits: emailData.orderAmountOrUnits || emailData.amount || emailData.units || '—',
    orderDateTime: emailData.orderDateTime || emailData.orderDate || createdDate,
    executionDate: emailData.executionDate || createdDate,
    navDate: emailData.navDate || emailData.expectedDelivery || createdDate,
    paymentMode: emailData.paymentMode || 'Online Transfer',
    transactionRef: emailData.transactionRef || emailData.orderId || 'N/A',
    folioNo: emailData.folioNo || 'N/A',
    allotmentDate: emailData.allotmentDate || emailData.expectedDelivery || createdDate,
    settlementDays: emailData.settlementDays || '1',
    navApplied: emailData.navApplied || emailData.price || '0',
    unitsAllotted: emailData.unitsAllotted || emailData.units || '0',
    totalValue: emailData.totalValue || emailData.amount || '0',
    totalUnitsHeld: emailData.totalUnitsHeld || emailData.units || '0',
    currentValue: emailData.currentValue || emailData.amount || '0',
    unrealisedPL: emailData.unrealisedPL || '0',
    plClass: emailData.plClass || 'neutral',
    plPercent: emailData.plPercent || '0',
    bankAccLast4: emailData.bankAccLast4 || '0000',
    ctaUrl: emailData.ctaUrl || emailData.verificationLink || 'https://safalmoney.com',
    ctaText: emailData.ctaText || 'Continue',
    supportEmail: emailData.supportEmail || 'support@safalmoney.com',
    supportPhone: emailData.supportPhone || '+91 1234567890',
    brandName: emailData.brandName || 'Safal Money',
    disclaimerText: emailData.disclaimerText || '',
    ...emailData
  };
}

function resolveReferenceTemplate(category, emailData = {}) {
  const entry = CATEGORY_TEMPLATE_MAP[category];
  if (!entry) {
    return '';
  }

  const key = category === 'kyc'
    ? String(emailData.kycType || 'pending').toLowerCase()
    : category === 'order-placement'
      ? String(emailData.orderType || 'placed').toLowerCase()
      : null;

  const templateFile = typeof entry === 'string' ? entry : entry[key] || entry.pending || entry.placed;
  const templatePath = path.join(CATEGORY_TEMPLATES_DIR, category, templateFile);

  return fs.existsSync(templatePath) ? templatePath : '';
}

function buildCategoryEmail(category, emailData) {
  const templatePath = resolveReferenceTemplate(category, emailData);
  if (!templatePath) {
    return '';
  }

  const template = loadTemplate(templatePath);
  const normalizedData = buildReferenceData(emailData);

  return replaceAssetUrls(replacePlaceholders(template, normalizedData));
}

module.exports = {
  replacePlaceholders,
  buildCategoryEmail,
  CATEGORY_TEMPLATES_DIR,
  EMAIL_ASSET_CDN_BASE_URL
};
