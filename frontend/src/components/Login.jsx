import React, { useState } from 'react';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (!username.trim() || !password.trim()) {
      setError('Please fill in all fields');
      return;
    }
    
    if (username.trim().length < 3) {
      setError('Username must be at least 3 characters');
      return;
    }
    
    if (password.length < 4) {
      setError('Password must be at least 4 characters');
      return;
    }
    
    if (isSignup) {
      // Sign up - save user and login
      const userData = { username: username.trim(), password };
      localStorage.setItem(`user_${username.trim()}`, JSON.stringify(userData));
      onLogin(username.trim());
    } else {
      // Login - check credentials
      const savedUser = localStorage.getItem(`user_${username.trim()}`);
      if (savedUser) {
        const userData = JSON.parse(savedUser);
        if (userData.password === password) {
          onLogin(username.trim());
        } else {
          setError('Invalid password!');
        }
      } else {
        setError('User not found! Please sign up first.');
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>💰 Expense Tracker</h1>
          <p>{isSignup ? '🎉 Create Account' : '👋 Welcome Back'}</p>
        </div>
        
        {error && (
          <div className="error-message">
            ❌ {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <input
              type="text"
              placeholder="👤 Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          
          <div className="input-group">
            <input
              type="password"
              placeholder="🔒 Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="login-btn">
            {isSignup ? '✨ Sign Up' : '🚀 Login'}
          </button>
        </form>
        
        <div className="login-toggle">
          <p>
            {isSignup ? 'Already have an account?' : "Don't have an account?"}
            <button 
              type="button" 
              onClick={() => {
                setIsSignup(!isSignup);
                setError('');
              }}
              className="toggle-btn"
            >
              {isSignup ? 'Login' : 'Sign Up'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;