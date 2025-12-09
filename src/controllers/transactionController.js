// src/controllers/transactionController.js
const transactionService = require('../services/transactionService');

exports.createTransaction = async (req, res, next) => {
  try {
    const transaction = await transactionService.createTransaction(
      req.user.id,
      req.body
    );
    res.status(201).json({ message: 'Transaction created', data: transaction });
  } catch (err) {
    next(err);
  }
};

exports.getAllTransactions = async (req, res, next) => {
  try {
    const txs = await transactionService.getAllTransactions(req.user.id);
    res.status(200).json({ data: txs });
  } catch (err) {
    next(err);
  }
};

exports.getTransactionById = async (req, res, next) => {
  try {
    const tx = await transactionService.getTransactionById(
      req.user.id,
      req.params.id
    );
    if (!tx) return res.status(404).json({ message: 'Transaction not found' });
    res.status(200).json({ data: tx });
  } catch (err) {
    next(err);
  }
};

exports.updateTransaction = async (req, res, next) => {
  try {
    const updated = await transactionService.updateTransaction(
      req.user.id,
      req.params.id,
      req.body
    );
    if (!updated)
      return res.status(404).json({ message: 'Transaction not found' });
    res.status(200).json({ message: 'Transaction updated', data: updated });
  } catch (err) {
    next(err);
  }
};

exports.deleteTransaction = async (req, res, next) => {
  try {
    const deleted = await transactionService.deleteTransaction(
      req.user.id,
      req.params.id
    );
    if (!deleted)
      return res.status(404).json({ message: 'Transaction not found' });
    res.status(200).json({ message: 'Transaction deleted' });
  } catch (err) {
    next(err);
  }
};
