import React from 'react';

const ExpenseItem = ({ expense, onDelete }) => {
  const categoryColors = {
    food: '#FFB3BA',
    transport: '#BAFFC9',
    entertainment: '#BAE1FF',
    utilities: '#FFFFBA',
    shopping: '#FFDFBA',
    health: '#E0BBE4',
    other: '#D4EDDA'
  };

  const categoryEmojis = {
    food: '🍴',
    transport: '🚗',
    entertainment: '🎬',
    utilities: '⚡',
    shopping: '🛍️',
    health: '🏥',
    other: '💼'
  };

  return (
    <div 
      className="expense-item"
      style={{ borderLeft: `5px solid ${categoryColors[expense.category] || '#D4EDDA'}` }}
    >
      <div className="expense-info">
        <div className="expense-header">
          <span className="expense-emoji">
            {expense.emoji || categoryEmojis[expense.category] || '💼'}
          </span>
          <h3>{expense.description}</h3>
        </div>
        <div className="expense-meta">
          <span className="category" style={{ backgroundColor: categoryColors[expense.category] || '#D4EDDA' }}>
            {expense.category}
          </span>
          <span className="date">📅 {expense.date}</span>
        </div>
      </div>
      <div className="expense-amount">
        <span className="amount">${expense.amount.toFixed(2)}</span>
        <button onClick={() => onDelete(expense.id)} className="delete-btn">
          🗑️
        </button>
      </div>
    </div>
  );
};

export default ExpenseItem;