import React from 'react';

const ExpenseItem = ({ expense, onDelete }) => {
  const categoryColors = {
    Food: '#FFB3BA',
    Transport: '#BAFFC9',
    Entertainment: '#BAE1FF',
    Utilities: '#FFFFBA',
    Other: '#D4EDDA'
  };

  const categoryEmojis = {
    Food: '🍴',
    Transport: '🚗',
    Entertainment: '🎬',
    Utilities: '⚡',
    Other: '💼'
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      onDelete(expense._id);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <div 
      className="expense-item"
      style={{ borderLeft: `5px solid ${categoryColors[expense.category] || '#D4EDDA'}` }}
    >
      <div className="expense-info">
        <div className="expense-header">
          <span className="expense-emoji">
            {categoryEmojis[expense.category] || '💼'}
          </span>
          <h3>{expense.description}</h3>
        </div>
        <div className="expense-meta">
          <span className="category" style={{ backgroundColor: categoryColors[expense.category] || '#D4EDDA' }}>
            {expense.category}
          </span>
          <span className="date">📅 {formatDate(expense.date)}</span>
        </div>
      </div>
      <div className="expense-amount">
        <span className="amount">${expense.amount.toFixed(2)}</span>
        <button onClick={handleDelete} className="delete-btn">
          🗑️
        </button>
      </div>
    </div>
  );
};

export default ExpenseItem;