const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post("/login", authController.login);
router.post("/register", authController.register);

router.get('/logout', authController.logout);

router.get('/forgot', authController.forgotPassword);
router.post('/forgot', authController.forgotPasswordPost);

module.exports = router;