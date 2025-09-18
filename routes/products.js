const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const auth = require('../middleware/auth');

router.get('/', auth, productController.index);
router.get('/new', auth, productController.createForm);
router.post('/new', auth, productController.create);
router.get('/edit/:id', auth, productController.editForm);
router.post('/edit/:id', auth, productController.update);
router.get('/delete/:id', auth, productController.delete);

module.exports = router;
