// src/utils/aiHelper.js

function getSavingTips(summary) {
  const { totalIncome, totalExpense } = summary;

  if (!totalIncome) {
    return ['Add some income and expenses to get personalized saving tips.'];
  }

  const ratio = totalExpense / totalIncome;

  if (ratio > 0.8) {
    return [
      'You are spending more than 80% of your income.',
      'Consider cutting down on non-essential expenses (e.g., food delivery, shopping, subscriptions).',
    ];
  }

  if (ratio > 0.5) {
    return [
      'Your spending is moderate.',
      'Try to keep at least 20–30% of your income as savings each month.',
    ];
  }

  return [
    'Great job! Your savings look healthy.',
    'You can consider setting up an emergency fund or investing surplus money.',
  ];
}

module.exports = { getSavingTips };
