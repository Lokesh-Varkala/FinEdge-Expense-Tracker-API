// src/app.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const userRoutes = require('./routes/userRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const summaryRoutes = require('./routes/summaryRoutes');

const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const rateLimiter = require('./middleware/rateLimiter');

dotenv.config();

const app = express();

// Core middlewares
app.use(cors());
app.use(express.json());
app.use(logger);
app.use(rateLimiter);

// Health route
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'FinEdge API running' });
});

// Routes
app.use('/users', userRoutes);
app.use('/transactions', transactionRoutes);
app.use('/summary', summaryRoutes);

// Global error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`FinEdge API running at http://localhost:${PORT}`);
});

module.exports = app; // for tests
