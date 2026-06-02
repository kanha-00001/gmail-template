const nodemailer = require('nodemailer');
const { buildKYCEmail } = require('./builders/kyc-builder');
const { buildAccountCreationEmail } = require('./builders/account-creation-builder');
const { buildEmailVerificationEmail } = require('./builders/email-verification-builder');
const { buildWelcomeEmail } = require('./builders/welcome-builder');
const { buildOrderPlacementEmail } = require('./builders/order-placement-builder');

/**
 * Initialize email transporter
 */
function initializeTransporter(emailUser, emailAppPassword) {
  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false, // Use TLS, not SSL
    auth: {
      user: emailUser,
      pass: emailAppPassword
    },
    connectionTimeout: 10000,
    socketTimeout: 10000
  });
}

/**
 * Send lumpsum confirmation email
 */
// Legacy lumpsum confirmation functionality removed.

/**
 * Send custom HTML email
 */
async function sendCustomEmail(transporter, emailData) {
  try {
    const mailOptions = {
      from: `"${emailData.fromName}" <${emailData.fromEmail}>`,
      to: emailData.to,
      subject: emailData.subject,
      html: emailData.html
    };

    const info = await transporter.sendMail(mailOptions);
    
    return {
      success: true,
      messageId: info.messageId,
      accepted: info.accepted
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Send KYC Email
 */
async function sendKYCEmail(transporter, emailData) {
  try {
    const html = buildKYCEmail(emailData);

    const mailOptions = {
      from: `"${emailData.fromName || 'Safal Money'}" <${emailData.fromEmail}>`,
      to: emailData.to,
      subject: emailData.subject || 'KYC Verification Required - Safal Money',
      html
    };

    const info = await transporter.sendMail(mailOptions);
    
    return {
      success: true,
      messageId: info.messageId,
      accepted: info.accepted,
      html
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Send Account Creation Email
 */
async function sendAccountCreationEmail(transporter, emailData) {
  try {
    const html = buildAccountCreationEmail(emailData);

    const mailOptions = {
      from: `"${emailData.fromName || 'Safal Money'}" <${emailData.fromEmail}>`,
      to: emailData.to,
      subject: emailData.subject || 'Account Created Successfully - Safal Money',
      html
    };

    const info = await transporter.sendMail(mailOptions);
    
    return {
      success: true,
      messageId: info.messageId,
      accepted: info.accepted,
      html
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Send Email Verification Email
 */
async function sendEmailVerificationEmail(transporter, emailData) {
  try {
    const html = buildEmailVerificationEmail(emailData);

    const mailOptions = {
      from: `"${emailData.fromName || 'Safal Money'}" <${emailData.fromEmail}>`,
      to: emailData.to,
      subject: emailData.subject || 'Verify Your Email - Safal Money',
      html
    };

    const info = await transporter.sendMail(mailOptions);
    
    return {
      success: true,
      messageId: info.messageId,
      accepted: info.accepted,
      html
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Send Welcome Email
 */
async function sendWelcomeEmail(transporter, emailData) {
  try {
    const html = buildWelcomeEmail(emailData);

    const mailOptions = {
      from: `"${emailData.fromName || 'Safal Money'}" <${emailData.fromEmail}>`,
      to: emailData.to,
      subject: emailData.subject || 'Welcome to Safal Money',
      html
    };

    const info = await transporter.sendMail(mailOptions);
    
    return {
      success: true,
      messageId: info.messageId,
      accepted: info.accepted,
      html
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Send Order Placement Email
 */
async function sendOrderPlacementEmail(transporter, emailData) {
  try {
    const html = buildOrderPlacementEmail(emailData);

    const mailOptions = {
      from: `"${emailData.fromName || 'Safal Money'}" <${emailData.fromEmail}>`,
      to: emailData.to,
      subject: emailData.subject || 'Order Confirmation - Safal Money',
      html
    };

    const info = await transporter.sendMail(mailOptions);
    
    return {
      success: true,
      messageId: info.messageId,
      accepted: info.accepted,
      html
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}

module.exports = {
  initializeTransporter,
  sendCustomEmail,
  sendKYCEmail,
  sendAccountCreationEmail,
  sendEmailVerificationEmail,
  sendWelcomeEmail,
  sendOrderPlacementEmail
};
