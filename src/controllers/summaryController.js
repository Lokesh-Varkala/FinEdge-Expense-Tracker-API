// src/controllers/summaryController.js
const transactionService = require('../services/transactionService');
const cacheService = require('../services/cacheService');
const { buildSummary, buildMonthlyTrends, filterTransactions } = require('../utils/analytics');
const { getSavingTips } = require('../utils/aiHelper');

exports.getSummary = async (req, res, next) => {
  try {
    const cacheKey = `summary:${req.user.id}`;
    const cached = cacheService.get(cacheKey);
    if (cached) {
      return res.status(200).json({ data: cached, cached: true });
    }

    const txs = await transactionService.getAllTransactions(req.user.id);
    const summary = buildSummary(txs);
    const tips = getSavingTips(summary);

    const result = { summary, tips };
    cacheService.set(cacheKey, result);

    res.status(200).json({ data: result, cached: false });
  } catch (err) {
    next(err);
  }
};

exports.getAnalytics = async (req, res, next) => {
  try {
    const { category, from, to } = req.query;
    const txs = await transactionService.getAllTransactions(req.user.id);
    const filtered = filterTransactions(txs, { category, from, to });
    const summary = buildSummary(filtered);
    const trends = buildMonthlyTrends(filtered);
    res.status(200).json({ summary, trends });
  } catch (err) {
    next(err);
  }
};
