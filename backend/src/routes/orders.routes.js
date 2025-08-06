const express = require('express');
const router = express.Router();
const ordersController = require('../controllers/orders.controller');
const { authenticateToken, requireAdmin } = require('../middleware/auth.middleware');

// Public routes
router.get('/:id', ordersController.getOrderById);

// Protected routes (require admin authentication)
router.use(authenticateToken);
router.use(requireAdmin);

router.get('/', ordersController.getOrders);
router.put('/:id/status', ordersController.updateOrderStatus);
router.get('/admin/my-orders', ordersController.getAdminOrders);

module.exports = router;

