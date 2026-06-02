/**
 * Order Placement Email Builder
 * Handles: placed, completed
 */

const { buildCategoryEmail } = require('../category-builder');

const ORDER_TYPES = {
  PLACED: 'placed',
  COMPLETED: 'completed'
};

/**
 * Get default order email data based on type
 */
function getOrderDefaults(orderType) {
  const defaults = {
    placed: {
      emailTitle: 'Order Placed | Safal Money',
      statusIcon: '📦',
      statusTitle: 'Order Placed Successfully',
      statusSubtitle: 'Your investment order has been placed',
      bodyTitle: 'Order Confirmation',
      bodyText: 'Your investment order has been placed and is being processed. You\'ll receive a confirmation once it\'s completed.'
    },
    completed: {
      emailTitle: 'Order Completed | Safal Money',
      statusIcon: '✅',
      statusTitle: 'Order Completed',
      statusSubtitle: 'Your investment is now active',
      bodyTitle: 'Investment Successful',
      bodyText: 'Congratulations! Your investment order has been completed successfully.'
    }
  };

  return defaults[orderType] || defaults.placed;
}

/**
 * Build order placement email
 */
function buildOrderPlacementEmail(orderData) {
  const orderType = orderData.orderType || ORDER_TYPES.PLACED;
  const defaults = getOrderDefaults(orderType);

  const data = {
    ...defaults,
    investorName: orderData.investorName || orderData.userName || 'User',
    firstName: orderData.firstName || (orderData.userName ? String(orderData.userName).split(/\s+/)[0] : 'User'),
    emailAddress: orderData.emailAddress || orderData.userEmail || '',
    orderType,
    orderId: orderData.orderId || '',
    investmentName: orderData.investmentName || orderData.schemeName || '',
    schemeName: orderData.schemeName || orderData.investmentName || '',
    amcName: orderData.amcName || 'Safal Money',
    planType: orderData.planType || 'Direct',
    growthOrDividend: orderData.growthOrDividend || 'Growth',
    fundType: orderData.fundType || 'SIF',
    fundTypeClass: orderData.fundTypeClass || 'sif',
    orderTypeClass: orderData.orderTypeClass || orderType,
    amount: orderData.amount || '0',
    units: orderData.units || '0',
    price: orderData.price || '0',
    orderAmountOrUnits: orderData.orderAmountOrUnits || orderData.amount || '0',
    orderDate: orderData.orderDate || new Date().toLocaleDateString('en-IN'),
    orderDateTime: orderData.orderDateTime || orderData.orderDate || new Date().toLocaleString('en-IN'),
    executionDate: orderData.executionDate || new Date().toLocaleDateString('en-IN'),
    navDate: orderData.navDate || new Date().toLocaleDateString('en-IN'),
    navApplied: orderData.navApplied || orderData.price || '0',
    unitsAllotted: orderData.unitsAllotted || orderData.units || '0',
    totalValue: orderData.totalValue || orderData.amount || '0',
    totalUnitsHeld: orderData.totalUnitsHeld || orderData.units || '0',
    currentValue: orderData.currentValue || orderData.amount || '0',
    unrealisedPL: orderData.unrealisedPL || '0',
    plClass: orderData.plClass || 'positive',
    plPercent: orderData.plPercent || '0',
    allotmentDate: orderData.allotmentDate || new Date().toLocaleDateString('en-IN'),
    settlementDays: orderData.settlementDays || '2',
    bankAccLast4: orderData.bankAccLast4 || '1234',
    transactionRef: orderData.transactionRef || orderData.referenceId || 'N/A',
    folioNo: orderData.folioNo || 'N/A',
    expectedDelivery: orderData.expectedDelivery || '',
    ctaUrl: orderData.ctaUrl || 'https://safalmoney.com/orders',
    ctaText: orderData.ctaText || 'View Order Details',
    brandName: 'Safal Money',
    supportEmail: 'support@safalmoney.com',
    supportPhone: '+91 89206 01487',
    ...orderData
  };

  return buildCategoryEmail('order-placement', data);
}

module.exports = {
  buildOrderPlacementEmail,
  ORDER_TYPES,
  getOrderDefaults
};
