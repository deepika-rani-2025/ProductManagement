const express = require('express');
const router = express.Router();
const upload = require('../middleware/Upload');
const adminController = require('../controller/adminController');

router.get('/', adminController.dashboard);

router.get('/categories',adminController.categories);
router.post('/categories/add', adminController.addCategory);
router.get('/categories/delete/:id',adminController.deleteCategory);

router.get('/products',adminController.products);
router.post('/products/add', upload.single('image'), adminController.addProduct);
router.get('/products/edit/:id', adminController.editProductForm);
router.post('/products/update/:id', upload.single('image'), adminController.updateProduct);
router.get('/products/delete/:id',adminController.deleteProduct);

module.exports = router;