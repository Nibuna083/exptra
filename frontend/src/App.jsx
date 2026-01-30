import React, { useState, useEffect } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Summary from './components/Summary';
import Login from './components/Login';
import { apiService } from './api/apiService';
import './index.css';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
      fetchExpenses(savedToken);
    }
  }, []);

  const fetchExpenses = async (authToken) => {
    try {
      setLoading(true);
      const data = await apiService.expenses.getAll(authToken);
      setExpenses(data);
    } catch (error) {
      console.error('Error fetching expenses:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (userObj) => {
    setUser(userObj);
    const token = localStorage.getItem('token');
    setToken(token);
    fetchExpenses(token);
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    setExpenses([]);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const addExpense = async (expense) => {
    try {
      const newExpense = await apiService.expenses.create(token, expense);
      setExpenses([...expenses, newExpense]);
    } catch (error) {
      console.error('Error adding expense:', error);
      alert('Failed to add expense: ' + error.message);
    }
  };

  const deleteExpense = async (id) => {
    try {
      await apiService.expenses.delete(token, id);
      setExpenses(expenses.filter(exp => exp._id !== id));
    } catch (error) {
      console.error('Error deleting expense:', error);
      alert('Failed to delete expense: ' + error.message);
    }
  };

  const updateExpense = async (id, updatedData) => {
    try {
      const updated = await apiService.expenses.update(token, id, updatedData);
      setExpenses(expenses.map(exp => (exp._id === id ? updated : exp)));
    } catch (error) {
      console.error('Error updating expense:', error);
      alert('Failed to update expense: ' + error.message);
    }
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <div className="header">
        <div className="header-content">
          <div>
            <h1>💰 Expense Tracker ✨</h1>
            <p>Track your spending with style!</p>
          </div>
          <div className="user-info">
            <span>👋 Hi, {user.username}!</span>
            <button onClick={handleLogout} className="logout-btn">
              🚪 Logout
            </button>
          </div>
        </div>
      </div>
      {loading && <p className="loading">Loading expenses...</p>}
      <Summary expenses={expenses} />
      <ExpenseForm onAddExpense={addExpense} />
      <ExpenseList expenses={expenses} onDeleteExpense={deleteExpense} onUpdateExpense={updateExpense} />
    </div>
  );
}

export default App;