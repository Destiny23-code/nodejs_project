const express = require('express');
const router = express.Router();
const supplierController = require('../controllers/supplierController');
const auth = require('../middleware/auth');

router.get('/', auth, supplierController.index);
router.get('/new', auth, supplierController.createForm);
router.post('/new', auth, supplierController.create);
router.get('/edit/:id', auth, supplierController.editForm);
router.post('/edit/:id', auth, supplierController.update);
router.get('/delete/:id', auth, supplierController.delete);

module.exports = router;
