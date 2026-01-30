import React, { useState } from 'react';

const ExpenseForm = ({ onAddExpense }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [loading, setLoading] = useState(false);

  const categoryMap = {
    Food: 'food',
    Transport: 'transport',
    Entertainment: 'entertainment',
    Utilities: 'utilities',
    Other: 'other'
  };

  const categoryEmojis = {
    Food: '🍴',
    Transport: '🚗',
    Entertainment: '🎬',
    Utilities: '⚡',
    Other: '💼'
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description || !amount || !category) {
      alert('Please fill in all fields');
      return;
    }
    
    setLoading(true);
    try {
      await onAddExpense({
        description,
        amount: parseFloat(amount),
        category,
        date: new Date().toISOString().split('T')[0]
      });
      
      setDescription('');
      setAmount('');
      setCategory('Food');
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setLoading(false);
    }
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
            disabled={loading}
          />
        </div>
        <div className="input-group">
          <input
            type="number"
            placeholder="💵 Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            step="0.01"
            disabled={loading}
          />
        </div>
        <div className="input-group">
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            disabled={loading}
          >
            <option value="Food">🍴 Food</option>
            <option value="Transport">🚗 Transport</option>
            <option value="Entertainment">🎬 Entertainment</option>
            <option value="Utilities">⚡ Utilities</option>
            <option value="Other">💼 Other</option>
          </select>
        </div>
        <button type="submit" className="add-btn" disabled={loading}>
          {loading ? '⏳ Adding...' : '✨ Add Expense ✨'}
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;