/**
 * Email Template Configuration & Constants
 * Centralized configuration for email branding and defaults
 */

const EMAIL_TEMPLATES = {
  LUMPSUM_CONFIRMATION: 'lumpsumConfirmation'
};

const BRAND_CONFIG = {
  name: 'AUM Funds',
  logoUrl: 'https://d2n9de8t0hynd.cloudfront.net/app-logo.png',
  tagline: 'SIF to MF — Precision, not guesswork',
  colors: {
    primary: '#0A1628',
    secondary: '#0D1B3E',
    accent: '#F5B800',
    gold: '#C9A84C',
    light: '#EEF1F7',
    white: '#ffffff'
  }
};

const SUPPORT_CONFIG = {
  email: 'support@aumfund.com',
  website: 'https://aumfunds.com',
  websiteLabel: 'aumfunds.com',
  responseTime: 'Within 24 Hours',
  logoUrl: BRAND_CONFIG.logoUrl
};

const FOOTER_LINKS = [
  {
    url: 'https://aumfunds.com/privacy-policy',
    text: 'Privacy Policy'
  },
  {
    url: 'https://aumfunds.com/terms-conditions',
    text: 'Terms & Conditions'
  },
  {
    url: 'https://aumfunds.com/grievance',
    text: 'Grievance Redressal'
  },
  {
    url: 'https://www.sebi.gov.in/sebiweb/other/OtherAction.do?doRecognisedFvo=yes',
    text: 'SEBI SCORES'
  }
];

const EMAIL_SUBJECTS = {
  lumpsumConfirmation: 'Investment Confirmation - AUM Funds',
  investmentReceipt: 'Investment Receipt - AUM Funds',
  transactionConfirmation: 'Transaction Confirmation - AUM Funds'
};

const DISCLAIMER_TEXT = `Mutual Fund investments are subject to market risks. Please read all scheme-related documents carefully before investing. Past performance is not indicative of future returns. Specialised Investment Funds (SIFs) are subject to SEBI regulations under the SIF framework. The minimum investment in a SIF scheme is ₹10,00,000/- (Rupees Ten Lakhs) per PAN. SIF investments may involve higher risk including derivatives exposure, long-short strategies, and limited liquidity windows. Investors are advised to consult their financial advisor and assess their risk appetite before investing. AUM Funds acts as a registered distributor (ARN holder) and is not an investment adviser under SEBI (Investment Advisers) Regulations, 2013. This communication is for information purposes only and does not constitute investment advice. NAV of the scheme will be applicable as per the cut-off timings prescribed by SEBI/AMFI. Redemption proceeds are subject to exit load and applicable taxes including capital gains tax as per prevailing tax laws. Please retain this communication for your records. This is a system-generated email — please do not reply directly to this message.`;

const FOOTER_INFO = {
  reg: 'AMFI Registered Mutual Fund Distributor &nbsp;|&nbsp; ARN: ######<br>Registered & Corporate Office: [Address Line], Mumbai, India',
  copy: '&copy; 2026 AUM Funds. All rights reserved.<br><span style="color:#2A3E60;">You received this email because you have an active investment account with AUM Funds.</span>'
};

module.exports = {
  EMAIL_TEMPLATES,
  BRAND_CONFIG,
  SUPPORT_CONFIG,
  FOOTER_LINKS,
  EMAIL_SUBJECTS,
  DISCLAIMER_TEXT,
  FOOTER_INFO
};
