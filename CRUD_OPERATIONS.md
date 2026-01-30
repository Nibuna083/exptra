# 📊 Expense Tracker - CRUD Operations Guide

## Overview
This document provides a comprehensive guide to all CRUD (Create, Read, Update, Delete) operations implemented in the Expense Tracker application.

---

## 🔐 Authentication First

All expense operations require authentication. Users must:
1. Register or Login
2. Get JWT token from response
3. Include token in Authorization header for all requests

### Register
**Endpoint**: `POST /api/auth/register`

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "password": "password123"
  }'
```

**Response**:
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "username": "john_doe"
  }
}
```

### Login
**Endpoint**: `POST /api/auth/login`

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "password": "password123"
  }'
```

**Response**: Same as register response

---

## 📝 CREATE Operations

### Add Single Expense
**Endpoint**: `POST /api/expenses`

**Headers**:
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body**:
```json
{
  "description": "Grocery shopping at Whole Foods",
  "amount": 85.50,
  "category": "Food",
  "date": "2024-01-30"
}
```

**cURL Example**:
```bash
curl -X POST http://localhost:5000/api/expenses \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Grocery shopping",
    "amount": 85.50,
    "category": "Food",
    "date": "2024-01-30"
  }'
```

**Response**:
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "userId": "507f1f77bcf86cd799439011",
  "description": "Grocery shopping at Whole Foods",
  "amount": 85.50,
  "category": "Food",
  "date": "2024-01-30T00:00:00.000Z",
  "createdAt": "2024-01-30T10:30:00.000Z",
  "__v": 0
}
```

**Validation Rules**:
- `description`: Required, min 1 character
- `amount`: Required, must be a valid number
- `category`: Must be one of: Food, Transport, Entertainment, Utilities, Other
- `date`: Optional, defaults to current date if not provided

**Frontend Implementation** (in `ExpenseForm.jsx`):
```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const newExpense = await apiService.expenses.create(token, {
      description,
      amount: parseFloat(amount),
      category,
      date: new Date().toISOString().split('T')[0]
    });
    setExpenses([...expenses, newExpense]);
  } catch (error) {
    alert('Failed to add expense: ' + error.message);
  }
};
```

---

## 📖 READ Operations

### Get All User Expenses
**Endpoint**: `GET /api/expenses`

**Headers**:
```
Authorization: Bearer <token>
```

**cURL Example**:
```bash
curl -X GET http://localhost:5000/api/expenses \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response**:
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "userId": "507f1f77bcf86cd799439011",
    "description": "Grocery shopping",
    "amount": 85.50,
    "category": "Food",
    "date": "2024-01-30T00:00:00.000Z",
    "createdAt": "2024-01-30T10:30:00.000Z"
  },
  {
    "_id": "507f1f77bcf86cd799439013",
    "userId": "507f1f77bcf86cd799439011",
    "description": "Gas for car",
    "amount": 45.00,
    "category": "Transport",
    "date": "2024-01-29T00:00:00.000Z",
    "createdAt": "2024-01-29T15:45:00.000Z"
  }
]
```

**Features**:
- Returns expenses sorted by date (newest first)
- Only returns expenses for the authenticated user
- Empty array if no expenses exist

### Get Single Expense
**Endpoint**: `GET /api/expenses/:id`

**Headers**:
```
Authorization: Bearer <token>
```

**cURL Example**:
```bash
curl -X GET http://localhost:5000/api/expenses/507f1f77bcf86cd799439012 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response**:
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "userId": "507f1f77bcf86cd799439011",
  "description": "Grocery shopping",
  "amount": 85.50,
  "category": "Food",
  "date": "2024-01-30T00:00:00.000Z",
  "createdAt": "2024-01-30T10:30:00.000Z"
}
```

**Frontend Implementation** (in `App.jsx`):
```javascript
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
```

---

## ✏️ UPDATE Operations

### Update Expense
**Endpoint**: `PUT /api/expenses/:id`

**Headers**:
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body** (all fields optional):
```json
{
  "description": "Updated description",
  "amount": 95.00,
  "category": "Food",
  "date": "2024-01-31"
}
```

**cURL Example**:
```bash
curl -X PUT http://localhost:5000/api/expenses/507f1f77bcf86cd799439012 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Weekly groceries",
    "amount": 95.00
  }'
```

**Response**:
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "userId": "507f1f77bcf86cd799439011",
  "description": "Weekly groceries",
  "amount": 95.00,
  "category": "Food",
  "date": "2024-01-30T00:00:00.000Z",
  "createdAt": "2024-01-30T10:30:00.000Z"
}
```

**Features**:
- Only provided fields are updated
- Other fields remain unchanged
- Returns the updated expense object
- Only owner of expense can update it

**Frontend Implementation** (in `App.jsx`):
```javascript
const updateExpense = async (id, updatedData) => {
  try {
    const updated = await apiService.expenses.update(token, id, updatedData);
    setExpenses(expenses.map(exp => (exp._id === id ? updated : exp)));
  } catch (error) {
    alert('Failed to update expense: ' + error.message);
  }
};
```

---

## 🗑️ DELETE Operations

### Delete Expense
**Endpoint**: `DELETE /api/expenses/:id`

**Headers**:
```
Authorization: Bearer <token>
```

**cURL Example**:
```bash
curl -X DELETE http://localhost:5000/api/expenses/507f1f77bcf86cd799439012 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response**:
```json
{
  "message": "Expense deleted"
}
```

**Features**:
- Permanently removes expense from database
- Only owner of expense can delete it
- Returns confirmation message
- Deletion is immediate and irreversible

**Frontend Implementation** (in `App.jsx`):
```javascript
const deleteExpense = async (id) => {
  try {
    await apiService.expenses.delete(token, id);
    setExpenses(expenses.filter(exp => exp._id !== id));
  } catch (error) {
    alert('Failed to delete expense: ' + error.message);
  }
};
```

**User Confirmation** (in `ExpenseItem.jsx`):
```javascript
const handleDelete = () => {
  if (window.confirm('Are you sure you want to delete this expense?')) {
    onDelete(expense._id);
  }
};
```

---

## 📡 API Service Implementation

The frontend uses a centralized API service (`apiService.js`) for all backend communication:

```javascript
// Create expense
const newExpense = await apiService.expenses.create(token, expenseData);

// Read expenses
const expenses = await apiService.expenses.getAll(token);

// Update expense
const updated = await apiService.expenses.update(token, expenseId, updates);

// Delete expense
await apiService.expenses.delete(token, expenseId);
```

---

## 🔒 Security Considerations

1. **JWT Authentication**: All expense operations require valid JWT token
2. **User Isolation**: Users can only access their own expenses
3. **Authorization Checks**: Backend verifies userId matches authenticated user
4. **Password Hashing**: Passwords are hashed with bcryptjs
5. **Token Expiry**: Tokens expire after 24 hours

---

## 🧪 Testing CRUD Operations

### Test Sequence
1. **Register** a new user
2. **Create** multiple expenses (different categories)
3. **Read** all expenses
4. **Update** an expense
5. **Delete** an expense

### Sample Data for Testing
```json
{
  "expenses": [
    {
      "description": "Coffee at Starbucks",
      "amount": 5.50,
      "category": "Food",
      "date": "2024-01-30"
    },
    {
      "description": "Uber ride",
      "amount": 12.75,
      "category": "Transport",
      "date": "2024-01-30"
    },
    {
      "description": "Movie tickets",
      "amount": 28.00,
      "category": "Entertainment",
      "date": "2024-01-29"
    },
    {
      "description": "Electricity bill",
      "amount": 120.00,
      "category": "Utilities",
      "date": "2024-01-28"
    }
  ]
}
```

---

## 📊 Database Relationships

```
User (One-to-Many) Expense
  |                  |
  |                  └─ _id (ObjectId)
  |                  └─ userId (Reference to User._id)
  |                  └─ description (String)
  |                  └─ amount (Number)
  |                  └─ category (String enum)
  |                  └─ date (Date)
  |                  └─ createdAt (Date)
  |
  └─ _id (ObjectId)
  └─ username (String)
  └─ password (String - hashed)
  └─ createdAt (Date)
```

---

## ✅ Checklist for Implementation

- [x] User registration endpoint
- [x] User login endpoint
- [x] Create expense endpoint
- [x] Read all expenses endpoint
- [x] Read single expense endpoint
- [x] Update expense endpoint
- [x] Delete expense endpoint
- [x] JWT authentication middleware
- [x] User authorization checks
- [x] Input validation
- [x] Error handling
- [x] Frontend API service
- [x] Frontend components integration
- [x] MongoDB integration
- [x] Environment configuration

---

**Last Updated**: January 30, 2024
**Application Status**: ✅ Fully Functional CRUD Operations
