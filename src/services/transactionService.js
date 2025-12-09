// src/services/transactionService.js
const transactionModel = require('../models/transactionModel');

async function createTransaction(userId, payload) {
  return transactionModel.create({ ...payload, userId });
}

async function getAllTransactions(userId) {
  const txs = await transactionModel.findAll();
  // scope to user
  return txs.filter((t) => t.userId === userId);
}

async function getTransactionById(userId, id) {
  const tx = await transactionModel.findById(id);
  if (!tx || tx.userId !== userId) return null;
  return tx;
}

async function updateTransaction(userId, id, updates) {
  const tx = await transactionModel.findById(id);
  if (!tx || tx.userId !== userId) return null;
  return transactionModel.update(id, updates);
}

async function deleteTransaction(userId, id) {
  const tx = await transactionModel.findById(id);
  if (!tx || tx.userId !== userId) return false;
  return transactionModel.remove(id);
}

module.exports = {
  createTransaction,
  getAllTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
};
