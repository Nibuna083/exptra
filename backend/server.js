const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'expense_tracker_secret_key';

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage (replace with database in production)
let users = [];
let expenses = [];

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Register user
app.post('/api/auth/register', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    // Check if user exists
    const existingUser = users.find(u => u.username === username);
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = {
      id: Date.now().toString(),
      username,
      password: hashedPassword,
      createdAt: new Date()
    };

    users.push(user);

    // Generate token
    const token = jwt.sign({ id: user.id, username }, JWT_SECRET, { expiresIn: '24h' });

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: { id: user.id, username }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Login user
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password required' });
    }

    // Find user
    const user = users.find(u => u.username === username);
    if (!user) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign({ id: user.id, username }, JWT_SECRET, { expiresIn: '24h' });

    res.json({
      message: 'Login successful',
      token,
      user: { id: user.id, username }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get user expenses
app.get('/api/expenses', authenticateToken, (req, res) => {
  try {
    const userExpenses = expenses.filter(expense => expense.userId === req.user.id);
    res.json(userExpenses);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Add expense
app.post('/api/expenses', authenticateToken, (req, res) => {
  try {
    const { description, amount, category, date } = req.body;

    if (!description || !amount || !category) {
      return res.status(400).json({ error: 'Description, amount, and category required' });
    }

    const expense = {
      id: Date.now().toString(),
      userId: req.user.id,
      description,
      amount: parseFloat(amount),
      category,
      date: date || new Date().toISOString().split('T')[0],
      createdAt: new Date()
    };

    expenses.push(expense);
    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Update expense
app.put('/api/expenses/:id', authenticateToken, (req, res) => {
  try {
    const { id } = req.params;
    const { description, amount, category, date } = req.body;

    const expenseIndex = expenses.findIndex(
      expense => expense.id === id && expense.userId === req.user.id
    );

    if (expenseIndex === -1) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    expenses[expenseIndex] = {
      ...expenses[expenseIndex],
      description: description || expenses[expenseIndex].description,
      amount: amount ? parseFloat(amount) : expenses[expenseIndex].amount,
      category: category || expenses[expenseIndex].category,
      date: date || expenses[expenseIndex].date,
      updatedAt: new Date()
    };

    res.json(expenses[expenseIndex]);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete expense
app.delete('/api/expenses/:id', authenticateToken, (req, res) => {
  try {
    const { id } = req.params;

    const expenseIndex = expenses.findIndex(
      expense => expense.id === id && expense.userId === req.user.id
    );

    if (expenseIndex === -1) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    expenses.splice(expenseIndex, 1);
    res.json({ message: 'Expense deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get expense statistics
app.get('/api/expenses/stats', authenticateToken, (req, res) => {
  try {
    const userExpenses = expenses.filter(expense => expense.userId === req.user.id);
    
    const total = userExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    
    const categoryTotals = userExpenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {});

    const monthlyTotals = userExpenses.reduce((acc, expense) => {
      const month = expense.date.substring(0, 7); // YYYY-MM
      acc[month] = (acc[month] || 0) + expense.amount;
      return acc;
    }, {});

    res.json({
      total,
      categoryTotals,
      monthlyTotals,
      count: userExpenses.length
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Expense Tracker API is ready!`);
});