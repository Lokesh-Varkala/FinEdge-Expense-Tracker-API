// src/models/userModel.js
const fs = require('fs/promises');
const path = require('path');
const { randomUUID } = require('crypto');

const USERS_PATH = path.join(__dirname, '../data/users.json');

async function readUsers() {
  const data = await fs.readFile(USERS_PATH, 'utf-8');
  return data ? JSON.parse(data) : [];
}

async function writeUsers(users) {
  await fs.writeFile(USERS_PATH, JSON.stringify(users, null, 2));
}

async function findByEmail(email) {
  const users = await readUsers();
  return users.find((u) => u.email === email);
}

async function findById(id) {
  const users = await readUsers();
  return users.find((u) => u.id === id);
}

async function create({ name, email, currency = 'INR' }) {
  const users = await readUsers();
  const user = {
    id: randomUUID(),
    name,
    email,
    currency,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  await writeUsers(users);
  return user;
}

module.exports = {
  readUsers,
  writeUsers,
  findByEmail,
  findById,
  create,
};
