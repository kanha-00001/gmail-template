/**
 * KYC Email Builder
 * Handles: pending, completed, failed, reminder
 */

const { buildCategoryEmail } = require('../category-builder');

const KYC_TYPES = {
  PENDING: 'pending',
  COMPLETED: 'completed',
  FAILED: 'failed',
  REMINDER: 'reminder'
};

/**
 * Get default KYC email data based on type
 */
function getKYCDefaults(kycType) {
  const defaults = {
    pending: {
      emailTitle: 'KYC Verification - Documents Required | Safal Money',
      statusIcon: '📋',
      statusTitle: 'KYC Verification Pending',
      statusSubtitle: 'We need some documents to verify your account',
      bodyTitle: 'Complete Your KYC',
      bodyText: 'To proceed with your investments, we need you to complete your KYC verification. Please upload the required documents.'
    },
    completed: {
      emailTitle: 'KYC Verification Complete | Safal Money',
      statusIcon: '✅',
      statusTitle: 'KYC Verification Complete',
      statusSubtitle: 'Your account is now fully verified',
      bodyTitle: 'Welcome to Safal Money',
      bodyText: 'Your KYC verification is complete. You can now start investing and accessing all features.'
    },
    failed: {
      emailTitle: 'KYC Verification Failed | Safal Money',
      statusIcon: '❌',
      statusTitle: 'KYC Verification Failed',
      statusSubtitle: 'Please resubmit your documents',
      bodyTitle: 'Verification Not Approved',
      bodyText: 'Unfortunately, your KYC verification could not be completed. Please review the requirements and resubmit.'
    },
    reminder: {
      emailTitle: 'KYC Verification Reminder | Safal Money',
      statusIcon: '⏰',
      statusTitle: 'KYC Verification Reminder',
      statusSubtitle: 'Complete your verification today',
      bodyTitle: 'Complete Your KYC Today',
      bodyText: 'We noticed you haven\'t completed your KYC yet. Complete it now to start investing.'
    }
  };

  return defaults[kycType] || defaults.pending;
}

/**
 * Build KYC email
 */
function buildKYCEmail(kycData) {
  const kycType = kycData.kycType || KYC_TYPES.PENDING;
  const defaults = getKYCDefaults(kycType);

  const emailData = {
    ...defaults,
    investorName: kycData.investorName || kycData.userName || 'User',
    firstName: kycData.firstName || (kycData.userName ? String(kycData.userName).split(/\s+/)[0] : 'User'),
    emailAddress: kycData.emailAddress || kycData.userEmail || '',
    userEmail: kycData.userEmail || '',
    kycType,
    ctaUrl: kycData.ctaUrl || 'https://safalmoney.com/kyc',
    ctaText: kycData.ctaText || 'Complete KYC',
    reason: kycData.reason || '',
    requiredDocuments: kycData.requiredDocuments || 'ID Proof, Address Proof, PAN Card',
    brandName: 'Safal Money',
    supportEmail: 'support@safalmoney.com',
    supportPhone: '+91 89206 01487',
    otpCode: kycData.otpCode || kycData.verificationCode || '',
    registrationDate: kycData.registrationDate || new Date().toLocaleDateString('en-IN'),
    verifiedDate: kycData.verifiedDate || new Date().toLocaleDateString('en-IN'),
    panStatus: kycData.panStatus || 'done',
    aadhaarStatus: kycData.aadhaarStatus || 'done',
    bankStatus: kycData.bankStatus || 'done',
    photoStatus: kycData.photoStatus || 'done',
    panStatusLabel: kycData.panStatusLabel || 'Submitted',
    aadhaarStatusLabel: kycData.aadhaarStatusLabel || 'Submitted',
    bankStatusLabel: kycData.bankStatusLabel || 'Submitted',
    photoStatusLabel: kycData.photoStatusLabel || 'Submitted',
    panKycStatus: kycData.panKycStatus || 'done',
    aadhaarKycStatus: kycData.aadhaarKycStatus || 'done',
    bankKycStatus: kycData.bankKycStatus || 'done',
    photoKycStatus: kycData.photoKycStatus || 'done',
    panKycStatusLabel: kycData.panKycStatusLabel || 'Verified',
    aadhaarKycStatusLabel: kycData.aadhaarKycStatusLabel || 'Verified',
    bankKycStatusLabel: kycData.bankKycStatusLabel || 'Verified',
    photoKycStatusLabel: kycData.photoKycStatusLabel || 'Verified',
    panKycDesc: kycData.panKycDesc || 'PAN submitted',
    aadhaarKycDesc: kycData.aadhaarKycDesc || 'Aadhaar submitted',
    bankKycDesc: kycData.bankKycDesc || 'Bank details submitted',
    photoKycDesc: kycData.photoKycDesc || 'Photo submitted',
    kycReferenceNo: kycData.kycReferenceNo || 'N/A',
    attemptsRemaining: kycData.attemptsRemaining || '1'
  };

  return buildCategoryEmail('kyc', emailData);
}

module.exports = {
  buildKYCEmail,
  KYC_TYPES,
  getKYCDefaults
};
