// src/routes/transactionRoutes.js
const express = require('express');
const router = express.Router();

const transactionController = require('../controllers/transactionController');
const { validateTransaction } = require('../middleware/validator');
const auth = require('../middleware/auth');

// All transaction routes protected
router.use(auth);

// POST /transactions
router.post('/', validateTransaction, transactionController.createTransaction);

// GET /transactions
router.get('/', transactionController.getAllTransactions);

// GET /transactions/:id
router.get('/:id', transactionController.getTransactionById);

// PATCH /transactions/:id
router.patch('/:id', validateTransaction, transactionController.updateTransaction);

// DELETE /transactions/:id
router.delete('/:id', transactionController.deleteTransaction);

module.exports = router;
