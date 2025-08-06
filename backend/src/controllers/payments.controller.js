const paymentsService = require('../services/payments.service');
const transfersService = require('../services/transfers.service');

const initializePayment = async (req, res, next) => {
  try {
    const result = await paymentsService.initializePayment(req.body);
    
    res.status(200).json({
      success: true,
      message: 'Payment initialized successfully',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

const verifyPayment = async (req, res, next) => {
  try {
    const { reference } = req.params;
    const result = await paymentsService.verifyPayment(reference);
    
    if (result.success) {
      // Initiate transfers to admins
      await transfersService.initiateTransfers(result.order.id);
      
      res.status(200).json({
        success: true,
        message: 'Payment verified successfully',
        data: result
      });
    } else {
      res.status(400).json({
        success: false,
        message: result.message
      });
    }
  } catch (error) {
    next(error);
  }
};

const handleWebhook = async (req, res, next) => {
  try {
    const event = req.body;
    
    if (event.event === 'charge.success') {
      const reference = event.data.reference;
      await paymentsService.verifyPayment(reference);
    }
    
    res.status(200).json({ success: true });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  initializePayment,
  verifyPayment,
  handleWebhook
};

