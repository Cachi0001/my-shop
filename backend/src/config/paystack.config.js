const paystack = require('paystack')(process.env.PAYSTACK_SECRET_KEY);

if (!process.env.PAYSTACK_SECRET_KEY) {
  throw new Error('PAYSTACK_SECRET_KEY environment variable is required');
}

const paystackConfig = {
  initializePayment: async (data) => {
    try {
      return await paystack.transaction.initialize(data);
    } catch (error) {
      throw new Error(`Paystack initialization error: ${error.message}`);
    }
  },

  verifyPayment: async (reference) => {
    try {
      return await paystack.transaction.verify(reference);
    } catch (error) {
      throw new Error(`Paystack verification error: ${error.message}`);
    }
  },

  createTransferRecipient: async (data) => {
    try {
      return await paystack.transferRecipient.create(data);
    } catch (error) {
      throw new Error(`Paystack recipient creation error: ${error.message}`);
    }
  },

  initiateTransfer: async (data) => {
    try {
      return await paystack.transfer.create(data);
    } catch (error) {
      throw new Error(`Paystack transfer error: ${error.message}`);
    }
  }
};

module.exports = paystackConfig;

