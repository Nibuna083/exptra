import React, { useState } from 'react';

const ExpenseForm = ({ onAddExpense }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');

  const categoryEmojis = {
    food: '🍴',
    transport: '🚗',
    entertainment: '🎬',
    utilities: '⚡',
    shopping: '🛍️',
    health: '🏥',
    other: '💼'
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description || !amount || !category) return;
    
    onAddExpense({
      description,
      amount: parseFloat(amount),
      category,
      emoji: categoryEmojis[category],
      date: new Date().toISOString().split('T')[0]
    });
    
    setDescription('');
    setAmount('');
    setCategory('');
  };

  return (
    <div className="expense-form-container">
      <h2>➕ Add New Expense</h2>
      <form onSubmit={handleSubmit} className="expense-form">
        <div className="input-group">
          <input
            type="text"
            placeholder="📝 What did you spend on?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="input-group">
          <input
            type="number"
            placeholder="💵 Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div className="input-group">
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">📋 Select Category</option>
            <option value="food">🍴 Food</option>
            <option value="transport">🚗 Transport</option>
            <option value="entertainment">🎬 Entertainment</option>
            <option value="utilities">⚡ Utilities</option>
            <option value="shopping">🛍️ Shopping</option>
            <option value="health">🏥 Health</option>
            <option value="other">💼 Other</option>
          </select>
        </div>
        <button type="submit" className="add-btn">
          ✨ Add Expense ✨
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;