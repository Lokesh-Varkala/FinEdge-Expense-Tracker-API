// src/middleware/validator.js
exports.validateTransaction = (req, res, next) => {
  const { type, category, amount, date } = req.body;

  if (!type || !['income', 'expense'].includes(type)) {
    return res.status(400).json({ message: 'type must be income or expense' });
  }
  if (!category || typeof category !== 'string') {
    return res.status(400).json({ message: 'category is required' });
  }
  if (typeof amount !== 'number' || amount <= 0) {
    return res.status(400).json({ message: 'amount must be a positive number' });
  }
  if (date && isNaN(Date.parse(date))) {
    return res.status(400).json({ message: 'Invalid date format' });
  }

  next();
};
