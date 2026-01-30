import React, { useState, useEffect } from 'react';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import Summary from './components/Summary';
import Login from './components/Login';
import './index.css';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) setUser(savedUser);
  }, []);

  useEffect(() => {
    if (user) {
      const saved = localStorage.getItem(`expenses_${user}`);
      if (saved) {
        setExpenses(JSON.parse(saved));
      } else {
        setExpenses([]);
      }
    } else {
      setExpenses([]);
    }
  }, [user]);

  useEffect(() => {
    if (user && expenses.length >= 0) {
      localStorage.setItem(`expenses_${user}`, JSON.stringify(expenses));
    }
  }, [expenses, user]);

  const handleLogin = (username) => {
    setUser(username);
    localStorage.setItem('currentUser', username);
  };

  const handleLogout = () => {
    setUser(null);
    setExpenses([]);
    localStorage.removeItem('currentUser');
  };

  const addExpense = (expense) => {
    setExpenses([...expenses, { ...expense, id: Date.now() }]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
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
            <span>👋 Hi, {user}!</span>
            <button onClick={handleLogout} className="logout-btn">
              🚪 Logout
            </button>
          </div>
        </div>
      </div>
      <Summary expenses={expenses} />
      <ExpenseForm onAddExpense={addExpense} />
      <ExpenseList expenses={expenses} onDeleteExpense={deleteExpense} />
    </div>
  );
}

export default App;