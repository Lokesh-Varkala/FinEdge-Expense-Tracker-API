// src/models/transactionModel.js
const fs = require('fs/promises');
const path = require('path');
const { randomUUID } = require('crypto');

const TX_PATH = path.join(__dirname, '../data/transactions.json');

async function readTransactions() {
  const data = await fs.readFile(TX_PATH, 'utf-8');
  return data ? JSON.parse(data) : [];
}

async function writeTransactions(transactions) {
  await fs.writeFile(TX_PATH, JSON.stringify(transactions, null, 2));
}

async function findAll() {
  return readTransactions();
}

async function findById(id) {
  const txs = await readTransactions();
  return txs.find((t) => t.id === id);
}

async function create({ userId, type, category, amount, date }) {
  const txs = await readTransactions();
  const newTx = {
    id: randomUUID(),
    userId,
    type,
    category,
    amount,
    date: date || new Date().toISOString(),
    createdAt: new Date().toISOString(),
  };
  txs.push(newTx);
  await writeTransactions(txs);
  return newTx;
}

async function update(id, updates) {
  const txs = await readTransactions();
  const idx = txs.findIndex((t) => t.id === id);
  if (idx === -1) return null;
  txs[idx] = { ...txs[idx], ...updates };
  await writeTransactions(txs);
  return txs[idx];
}

async function remove(id) {
  const txs = await readTransactions();
  const idx = txs.findIndex((t) => t.id === id);
  if (idx === -1) return false;
  txs.splice(idx, 1);
  await writeTransactions(txs);
  return true;
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
};
