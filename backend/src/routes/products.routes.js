const express = require('express');
const router = express.Router();
const multer = require('multer');
const productsController = require('../controllers/products.controller');
const { authenticateToken, requireAdmin } = require('../middleware/auth.middleware');
const { validate, productSchema } = require('../middleware/validation.middleware');

// Configure multer for file uploads
const upload = multer({ dest: 'uploads/' });

// Public routes
router.get('/', productsController.getProducts);
router.get('/:id', productsController.getProductById);

// Protected routes (require admin authentication)
router.use(authenticateToken);
router.use(requireAdmin);

router.post('/', validate(productSchema), productsController.createProduct);
router.put('/:id', productsController.updateProduct);
router.delete('/:id', productsController.deleteProduct);
router.post('/:id/images', upload.array('images', 5), productsController.uploadProductImages);

module.exports = router;

