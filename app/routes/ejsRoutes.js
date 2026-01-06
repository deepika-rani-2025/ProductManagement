const express = require('express');
const router = express.Router();
const ejsController = require('../controller/ejsController');

router.get('/', ejsController.home);
router.get('/product/:id',ejsController.productDetail);

module.exports = router;