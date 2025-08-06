const crypto = require('crypto');
const { v4: uuidv4 } = require('uuid');

const generateOrderNumber = () => {
  const timestamp = Date.now().toString();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `ORD-${timestamp}-${random}`;
};

const generateSlug = (text) => {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim('-');
};

const calculateCustomerPrice = (adminPrice) => {
  // Customer pays admin_price / 0.93 to account for 7% platform fee
  return Math.ceil(adminPrice / 0.93);
};

const calculatePlatformCommission = (customerPrice, adminPrice) => {
  return customerPrice - adminPrice;
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN'
  }).format(amount);
};

const generateSecureToken = () => {
  return crypto.randomBytes(32).toString('hex');
};

const paginate = (page = 1, limit = 10) => {
  const offset = (page - 1) * limit;
  return { offset, limit: parseInt(limit) };
};

module.exports = {
  generateOrderNumber,
  generateSlug,
  calculateCustomerPrice,
  calculatePlatformCommission,
  formatCurrency,
  generateSecureToken,
  paginate
};

