const express = require('express');
const router = express.Router();
const paymentsController = require('../controllers/payments.controller');

// Public routes
router.post('/initialize', paymentsController.initializePayment);
router.get('/verify/:reference', paymentsController.verifyPayment);
router.post('/webhook', paymentsController.handleWebhook);

module.exports = router;

