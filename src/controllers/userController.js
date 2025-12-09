// src/controllers/userController.js
const userService = require('../services/userService');

exports.registerUser = async (req, res, next) => {
  try {
    const { name, email, currency } = req.body;
    const user = await userService.registerUser({ name, email, currency });
    res.status(201).json({ message: 'User registered', data: user });
  } catch (err) {
    next(err);
  }
};

exports.loginUser = async (req, res, next) => {
  try {
    const { email } = req.body;
    const result = await userService.loginUser(email);
    res.status(200).json({
      message: 'Login successful (mock)',
      user: result.user,
      token: result.token,
    });
  } catch (err) {
    next(err);
  }
};
