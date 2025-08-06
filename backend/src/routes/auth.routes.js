const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { validate, adminRegistrationSchema, adminLoginSchema } = require('../middleware/validation.middleware');
const { authenticateToken, requireAdmin } = require('../middleware/auth.middleware');

router.post('/owner-register', validate(adminRegistrationSchema), authController.register);
router.post('/login', validate(adminLoginSchema), authController.login);

router.post('/logout', authenticateToken, authController.logout);
router.get('/profile', authenticateToken, requireAdmin, authController.getProfile);

module.exports = router;

