const express = require("express");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const emailService = require("./mail/email-service");
const { buildKYCEmail } = require("./mail/builders/kyc-builder");
const { buildAccountCreationEmail } = require("./mail/builders/account-creation-builder");
const { buildEmailVerificationEmail } = require("./mail/builders/email-verification-builder");
const { buildWelcomeEmail } = require("./mail/builders/welcome-builder");
const { buildOrderPlacementEmail } = require("./mail/builders/order-placement-builder");

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "..", "assets")));

const PORT = process.env.PORT || 3000;
const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_APP_PASSWORD = process.env.EMAIL_APP_PASSWORD;
const DEFAULT_TO = process.env.DEFAULT_TO || EMAIL_USER;
const FROM_NAME = process.env.FROM_NAME || "AUM Funds";

if (!EMAIL_USER || !EMAIL_APP_PASSWORD) {
  console.warn(
    "Missing EMAIL_USER or EMAIL_APP_PASSWORD in .env. Email send endpoint will fail until set."
  );
}

const transporter = emailService.initializeTransporter(EMAIL_USER, EMAIL_APP_PASSWORD);

app.get("/health", (_req, res) => {
  res.status(200).json({ ok: true, service: "gmail-html-mail-service" });
});

app.post("/send-email", async (req, res) => {
  try {
    const { to, subject, html, fromName, fromEmail } = req.body;

    if (!to || !subject || !html) {
      return res.status(400).json({
        error: "Missing required fields.",
        details: "Request body must include to, subject, and html."
      });
    }

    const result = await emailService.sendCustomEmail(transporter, {
      to,
      subject,
      html,
      fromName: fromName || FROM_NAME,
      fromEmail: fromEmail || EMAIL_USER
    });

    if (!result.success) {
      return res.status(500).json({
        error: "Failed to send email.",
        details: result.error
      });
    }

    return res.status(200).json({
      message: "Email sent successfully.",
      messageId: result.messageId,
      accepted: result.accepted
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to send email.",
      details: error.message
    });
  }
});

app.post("/send-kyc-email", async (req, res) => {
  try {
    const { to, kycType, userName, reason, requiredDocuments, ctaUrl, subject, ...customData } = req.body;

    const emailData = {
      to: to || DEFAULT_TO,
      fromEmail: EMAIL_USER,
      fromName: FROM_NAME,
      subject: subject || "KYC Verification - Safal Money",
      kycType: kycType || "pending",
      userName: userName || "User",
      userEmail: to || DEFAULT_TO,
      reason,
      requiredDocuments,
      ctaUrl: ctaUrl || "https://safalmoney.com/kyc",
      ...customData
    };

    const result = await emailService.sendKYCEmail(transporter, emailData);

    if (!result.success) {
      return res.status(500).json({
        error: "Failed to send KYC email.",
        details: result.error
      });
    }

    return res.status(200).json({
      message: "KYC email sent successfully.",
      messageId: result.messageId,
      accepted: result.accepted
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to send KYC email.",
      details: error.message
    });
  }
});

app.post("/preview-kyc-email", (req, res) => {
  try {
    const { kycType, userName, reason, requiredDocuments, ctaUrl, ...customData } = req.body;

    const emailData = {
      kycType: kycType || "pending",
      userName: userName || "User",
      reason,
      requiredDocuments,
      ctaUrl: ctaUrl || "https://safalmoney.com/kyc",
      ...customData
    };

    const html = buildKYCEmail(emailData);

    return res.status(200).json({
      message: "KYC email preview generated successfully.",
      html
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to generate KYC email preview.",
      details: error.message
    });
  }
});

app.post("/send-account-creation-email", async (req, res) => {
  try {
    const { to, userName, accountId, ctaUrl, subject, ...customData } = req.body;

    const emailData = {
      to: to || DEFAULT_TO,
      fromEmail: EMAIL_USER,
      fromName: FROM_NAME,
      subject: subject || "Account Created Successfully - Safal Money",
      userName: userName || "User",
      userEmail: to || DEFAULT_TO,
      accountId,
      ctaUrl: ctaUrl || "https://safalmoney.com/dashboard",
      ...customData
    };

    const result = await emailService.sendAccountCreationEmail(transporter, emailData);

    if (!result.success) {
      return res.status(500).json({
        error: "Failed to send account creation email.",
        details: result.error
      });
    }

    return res.status(200).json({
      message: "Account creation email sent successfully.",
      messageId: result.messageId,
      accepted: result.accepted
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to send account creation email.",
      details: error.message
    });
  }
});

app.post("/preview-account-creation-email", (req, res) => {
  try {
    const { userName, accountId, ctaUrl, ...customData } = req.body;

    const emailData = {
      userName: userName || "User",
      accountId,
      ctaUrl: ctaUrl || "https://safalmoney.com/dashboard",
      ...customData
    };

    const html = buildAccountCreationEmail(emailData);

    return res.status(200).json({
      message: "Account creation email preview generated successfully.",
      html
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to generate account creation email preview.",
      details: error.message
    });
  }
});

app.post("/send-email-verification-email", async (req, res) => {
  try {
    const { to, userName, verificationLink, verificationCode, expiryTime, ctaUrl, subject, ...customData } = req.body;

    const emailData = {
      to: to || DEFAULT_TO,
      fromEmail: EMAIL_USER,
      fromName: FROM_NAME,
      subject: subject || "Verify Your Email - Safal Money",
      userName: userName || "User",
      userEmail: to || DEFAULT_TO,
      verificationLink: verificationLink || ctaUrl || "https://safalmoney.com/verify",
      verificationCode,
      expiryTime: expiryTime || "24 hours",
      ctaUrl: ctaUrl || verificationLink || "https://safalmoney.com/verify",
      ...customData
    };

    const result = await emailService.sendEmailVerificationEmail(transporter, emailData);

    if (!result.success) {
      return res.status(500).json({
        error: "Failed to send email verification email.",
        details: result.error
      });
    }

    return res.status(200).json({
      message: "Email verification email sent successfully.",
      messageId: result.messageId,
      accepted: result.accepted
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to send email verification email.",
      details: error.message
    });
  }
});

app.post("/preview-email-verification-email", (req, res) => {
  try {
    const { userName, verificationLink, verificationCode, expiryTime, ctaUrl, ...customData } = req.body;

    const emailData = {
      userName: userName || "User",
      verificationLink: verificationLink || ctaUrl || "https://safalmoney.com/verify",
      verificationCode,
      expiryTime: expiryTime || "24 hours",
      ctaUrl: ctaUrl || verificationLink || "https://safalmoney.com/verify",
      ...customData
    };

    const html = buildEmailVerificationEmail(emailData);

    return res.status(200).json({
      message: "Email verification email preview generated successfully.",
      html
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to generate email verification email preview.",
      details: error.message
    });
  }
});

app.post("/send-welcome-email", async (req, res) => {
  try {
    const { to, userName, investmentOptions, ctaUrl, subject, ...customData } = req.body;

    const emailData = {
      to: to || DEFAULT_TO,
      fromEmail: EMAIL_USER,
      fromName: FROM_NAME,
      subject: subject || "Welcome to Safal Money",
      userName: userName || "User",
      userEmail: to || DEFAULT_TO,
      investmentOptions,
      ctaUrl: ctaUrl || "https://safalmoney.com/invest",
      ...customData
    };

    const result = await emailService.sendWelcomeEmail(transporter, emailData);

    if (!result.success) {
      return res.status(500).json({
        error: "Failed to send welcome email.",
        details: result.error
      });
    }

    return res.status(200).json({
      message: "Welcome email sent successfully.",
      messageId: result.messageId,
      accepted: result.accepted
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to send welcome email.",
      details: error.message
    });
  }
});

app.post("/preview-welcome-email", (req, res) => {
  try {
    const { userName, investmentOptions, ctaUrl, ...customData } = req.body;

    const emailData = {
      userName: userName || "User",
      investmentOptions,
      ctaUrl: ctaUrl || "https://safalmoney.com/invest",
      ...customData
    };

    const html = buildWelcomeEmail(emailData);

    return res.status(200).json({
      message: "Welcome email preview generated successfully.",
      html
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to generate welcome email preview.",
      details: error.message
    });
  }
});

app.post("/send-order-placement-email", async (req, res) => {
  try {
    const { to, orderType, userName, orderId, investmentName, amount, units, price, orderDate, expectedDelivery, ctaUrl, subject, ...customData } = req.body;

    const emailData = {
      to: to || DEFAULT_TO,
      fromEmail: EMAIL_USER,
      fromName: FROM_NAME,
      subject: subject || "Order Confirmation - Safal Money",
      orderType: orderType || "placed",
      userName: userName || "User",
      userEmail: to || DEFAULT_TO,
      orderId,
      investmentName,
      amount,
      units,
      price,
      orderDate: orderDate || new Date().toLocaleDateString(),
      expectedDelivery,
      ctaUrl: ctaUrl || "https://safalmoney.com/orders",
      ...customData
    };

    const result = await emailService.sendOrderPlacementEmail(transporter, emailData);

    if (!result.success) {
      return res.status(500).json({
        error: "Failed to send order placement email.",
        details: result.error
      });
    }

    return res.status(200).json({
      message: "Order placement email sent successfully.",
      messageId: result.messageId,
      accepted: result.accepted
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to send order placement email.",
      details: error.message
    });
  }
});

app.post("/preview-order-placement-email", (req, res) => {
  try {
    const { orderType, userName, orderId, investmentName, amount, units, price, orderDate, expectedDelivery, ctaUrl, ...customData } = req.body;

    const emailData = {
      orderType: orderType || "placed",
      userName: userName || "User",
      orderId,
      investmentName,
      amount,
      units,
      price,
      orderDate: orderDate || new Date().toLocaleDateString(),
      expectedDelivery,
      ctaUrl: ctaUrl || "https://safalmoney.com/orders",
      ...customData
    };

    const html = buildOrderPlacementEmail(emailData);

    return res.status(200).json({
      message: "Order placement email preview generated successfully.",
      html
    });
  } catch (error) {
    return res.status(500).json({
      error: "Failed to generate order placement email preview.",
      details: error.message
    });
  }
});

const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use. Stop the existing server or start this one with a different PORT value.`);
    process.exit(1);
  }

  throw error;
});
