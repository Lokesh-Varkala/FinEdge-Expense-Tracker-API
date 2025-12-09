// src/utils/analytics.js

// Basic summary
function buildSummary(transactions = []) {
  let totalIncome = 0;
  let totalExpense = 0;

  transactions.forEach((t) => {
    if (t.type === 'income') totalIncome += t.amount;
    if (t.type === 'expense') totalExpense += t.amount;
  });

  return {
    totalIncome,
    totalExpense,
    balance: totalIncome - totalExpense,
  };
}

// Monthly trends
function buildMonthlyTrends(transactions = []) {
  const map = {};

  transactions.forEach((t) => {
    const dateStr = t.date || t.createdAt || new Date().toISOString();
    const monthKey = dateStr.slice(0, 7); // YYYY-MM
    if (!map[monthKey]) {
      map[monthKey] = { income: 0, expense: 0 };
    }
    if (t.type === 'income') map[monthKey].income += t.amount;
    if (t.type === 'expense') map[monthKey].expense += t.amount;
  });

  return Object.entries(map).map(([month, data]) => ({
    month,
    income: data.income,
    expense: data.expense,
    balance: data.income - data.expense,
  }));
}

// Filter by category or date range
function filterTransactions(transactions, { category, from, to }) {
  return transactions.filter((t) => {
    let ok = true;
    if (category) ok = ok && t.category === category;
    if (from) ok = ok && (t.date || t.createdAt) >= from;
    if (to) ok = ok && (t.date || t.createdAt) <= to;
    return ok;
  });
}

module.exports = {
  buildSummary,
  buildMonthlyTrends,
  filterTransactions,
};
