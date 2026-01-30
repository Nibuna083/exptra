import React from 'react';

const Summary = ({ expenses }) => {
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {});

  const categoryColors = {
    Food: '#FFB3BA',
    Transport: '#BAFFC9',
    Entertainment: '#BAE1FF',
    Utilities: '#FFFFBA',
    Other: '#D4EDDA'
  };

  return (
    <div className="summary">
      <div className="total-card">
        <h2>💰 Total Expenses</h2>
        <div className="total-amount">${total.toFixed(2)}</div>
      </div>
      {Object.keys(categoryTotals).length > 0 && (
        <div className="category-breakdown">
          <h3>📊 Spending by Category</h3>
          <div className="category-grid">
            {Object.entries(categoryTotals).map(([category, amount]) => {
              const emoji = {
                Food: '🍴',
                Transport: '🚗',
                Entertainment: '🎬',
                Utilities: '⚡',
                Other: '💼'
              }[category] || '💼';
              
              return (
                <div 
                  key={category} 
                  className="category-card"
                  style={{ backgroundColor: categoryColors[category] || '#D4EDDA' }}
                >
                  <div className="category-emoji">{emoji}</div>
                  <div className="category-name">{category}</div>
                  <div className="category-amount">${amount.toFixed(2)}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Summary;