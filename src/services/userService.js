// src/services/userService.js
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');
const AppError = require('../utils/CustomError');

async function registerUser({ name, email, currency }) {
  const existing = await userModel.findByEmail(email);
  if (existing) {
    throw new AppError('Email already registered', 400);
  }
  return userModel.create({ name, email, currency });
}

// Simple JWT mock login: just needs email
async function loginUser(email) {
  const user = await userModel.findByEmail(email);
  if (!user) {
    throw new AppError('User not found', 404);
  }
  const token = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET || 'devsecret',
    { expiresIn: '1h' }
  );
  return { user, token };
}

module.exports = {
  registerUser,
  loginUser,
};
