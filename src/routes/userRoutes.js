// src/routes/userRoutes.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// POST /users  → register
router.post('/', userController.registerUser);

// POST /users/login → JWT mock
router.post('/login', userController.loginUser);

module.exports = router;
