import React from 'react';
import ExpenseItem from './ExpenseItem';

const ExpenseList = ({ expenses, onDeleteExpense, onUpdateExpense }) => {
  if (expenses.length === 0) {
    return (
      <div className="no-expenses">
        <div className="empty-state">
          <div className="empty-emoji">💸</div>
          <h3>No expenses yet!</h3>
          <p>Start tracking your spending by adding your first expense above ✨</p>
        </div>
      </div>
    );
  }

  return (
    <div className="expense-list">
      <h2>📋 Recent Expenses</h2>
      <div className="expenses-container">
        {expenses.map(expense => (
          <ExpenseItem
            key={expense._id}
            expense={expense}
            onDelete={onDeleteExpense}
            onUpdate={onUpdateExpense}
          />
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;