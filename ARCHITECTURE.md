# 🏗️ Expense Tracker - Architecture & File Structure

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND (React)                         │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                     App.jsx (Main Component)               │ │
│  │  • State: expenses, user, token, loading                   │ │
│  │  • Handlers: Login, Logout, CRUD operations               │ │
│  └────────────────────────────────────────────────────────────┘ │
│           │          │           │          │           │       │
│           ▼          ▼           ▼          ▼           ▼       │
│  ┌─────────────┐ ┌────────────┐ ┌────────────┐ ┌─────────────┐ │
│  │   Login     │ │   Summary  │ │  Expense   │ │  Expense    │ │
│  │ Component   │ │ Component  │ │   Form     │ │    List     │ │
│  └─────────────┘ └────────────┘ │ Component  │ │ Component   │ │
│                                 └────────────┘ └──────┬──────┘ │
│                                       │                │        │
│                                       │                ▼        │
│                                       │         ┌──────────────┐│
│                                       │         │ ExpenseItem  ││
│                                       │         │ Component    ││
│                                       │         └──────────────┘│
│  ┌────────────────────────────────────────────────────────────┐ │
│  │           apiService.js (API Communication)                │ │
│  │  • auth.register()   • auth.login()                         │ │
│  │  • expenses.getAll() • expenses.create()                    │ │
│  │  • expenses.update() • expenses.delete()                    │ │
│  └────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────┬──────────────────────────────┘
                                   │
                    HTTP Requests (REST API)
                    Bearer Token in Headers
                                   │
                                   ▼
┌──────────────────────────────────────────────────────────────────┐
│                      BACKEND (Express/Node)                       │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │                    server.js (Entry Point)                 │  │
│  │  • Initialize Express app                                  │  │
│  │  • Connect to MongoDB                                       │  │
│  │  • Mount routes and middleware                              │  │
│  └────────────────────────────────────────────────────────────┘  │
│                    │                      │                      │
│                    ▼                      ▼                      │
│  ┌─────────────────────────────┐  ┌──────────────────────────┐  │
│  │   Routes/auth.js            │  │  Routes/expenses.js      │  │
│  │  • POST /register           │  │  • GET /                 │  │
│  │  • POST /login              │  │  • GET /:id              │  │
│  └──────────────────┬──────────┘  │  • POST /                │  │
│                     │             │  • PUT /:id              │  │
│                     │             │  • DELETE /:id           │  │
│  ┌──────────────────┴─────────────┴──────────────────────────┐  │
│  │              Middleware (authenticateToken)               │  │
│  │  • Verify JWT token                                        │  │
│  │  • Extract user info                                       │  │
│  │  • Protect routes                                          │  │
│  └────────────────────────────────────────────────────────────┘  │
│                          │                                        │
│                          ▼                                        │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │              Models                                         │  │
│  │  ┌──────────────────┐      ┌──────────────────────────┐   │  │
│  │  │  User.js Schema  │      │  Expense.js Schema       │   │  │
│  │  │  • username      │      │  • userId (ref User)     │   │  │
│  │  │  • password      │      │  • description           │   │  │
│  │  │  • createdAt     │      │  • amount                │   │  │
│  │  │  • comparePassword() │  │  • category              │   │  │
│  │  └──────────────────┘      │  • date                  │   │  │
│  │                             │  • createdAt             │   │  │
│  │                             └──────────────────────────┘   │  │
│  └────────────────────────────────────────────────────────────┘  │
│                          │                                        │
│                          ▼                                        │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │         db/connection.js (Database Connection)             │  │
│  │  • MongoDB Atlas URI from .env                              │  │
│  │  • Mongoose connection setup                                │  │
│  └────────────────────────────────────────────────────────────┘  │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                          Mongoose
                         (ODM Layer)
                               │
                               ▼
        ┌──────────────────────────────────────┐
        │     MongoDB Atlas (Cloud Database)   │
        │  ┌────────────┐  ┌───────────────┐  │
        │  │  users     │  │  expenses     │  │
        │  │  collection│  │  collection   │  │
        │  └────────────┘  └───────────────┘  │
        │                                      │
        │  Secure connection via URI           │
        │  (username, password, cluster info)  │
        └──────────────────────────────────────┘
```

## Complete File Structure

```
expanse-tracker/
│
├── 📄 SETUP_GUIDE.md                 # Installation & setup instructions
├── 📄 CRUD_OPERATIONS.md             # Detailed CRUD operations guide
├── 📄 ARCHITECTURE.md                # This file
├── 🎯 start.bat                      # Quick start script (Windows)
│
├── 📁 backend/
│   ├── 📄 server.js                  # Main server file
│   ├── 📄 package.json               # Backend dependencies
│   ├── 📄 .env                       # Environment variables
│   ├── 📄 .gitignore                 # Git ignore patterns
│   │
│   ├── 📁 db/
│   │   └── 📄 connection.js          # MongoDB connection setup
│   │
│   ├── 📁 models/
│   │   ├── 📄 User.js                # User schema with bcrypt methods
│   │   └── 📄 Expense.js             # Expense schema
│   │
│   ├── 📁 routes/
│   │   ├── 📄 auth.js                # Authentication routes
│   │   │   ├── POST /register        # User registration
│   │   │   └── POST /login           # User login
│   │   │
│   │   └── 📄 expenses.js            # Expense CRUD routes
│   │       ├── GET /                 # Get all expenses
│   │       ├── GET /:id              # Get single expense
│   │       ├── POST /                # Create expense
│   │       ├── PUT /:id              # Update expense
│   │       └── DELETE /:id           # Delete expense
│   │
│   └── 📁 node_modules/              # Installed dependencies
│
├── 📁 frontend/
│   ├── 📄 package.json               # Frontend dependencies
│   │
│   ├── 📁 public/
│   │   ├── 📄 index.html             # HTML template
│   │   └── favicon.ico               # App icon
│   │
│   ├── 📁 src/
│   │   ├── 📄 App.jsx                # Main React component
│   │   ├── 📄 index.js               # React entry point
│   │   ├── 📄 index.css              # Global styles
│   │   │
│   │   ├── 📁 api/
│   │   │   └── 📄 apiService.js      # API client service
│   │   │       ├── auth.register()
│   │   │       ├── auth.login()
│   │   │       ├── expenses.getAll()
│   │   │       ├── expenses.create()
│   │   │       ├── expenses.update()
│   │   │       └── expenses.delete()
│   │   │
│   │   └── 📁 components/
│   │       ├── 📄 Login.jsx          # Login/Registration form
│   │       │   ├── Register flow
│   │       │   └── Login flow
│   │       │
│   │       ├── 📄 ExpenseForm.jsx    # Add new expense form
│   │       │   └── Form validation
│   │       │
│   │       ├── 📄 ExpenseList.jsx    # List all expenses
│   │       │   └── Empty state handling
│   │       │
│   │       ├── 📄 ExpenseItem.jsx    # Individual expense display
│   │       │   ├── Delete button
│   │       │   └── Format date & amount
│   │       │
│   │       └── 📄 Summary.jsx        # Expense summary
│   │           └── Total calculations
│   │
│   └── 📁 node_modules/              # Installed dependencies
│
└── 📁 Frontend/ (Legacy - can be deleted)
```

## Data Flow Diagrams

### User Authentication Flow
```
┌─────────────┐
│   User      │
└──────┬──────┘
       │
       ▼
┌─────────────────────────────┐
│ Enter credentials in Login  │
│ Component                   │
└──────┬──────────────────────┘
       │
       ▼
┌─────────────────────────────┐
│ Call apiService.auth.       │
│ register() or login()       │
└──────┬──────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│ POST /api/auth/register or /login    │
│ with username & password             │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│ Server validates credentials,        │
│ hashes password, generates JWT       │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│ Return JWT token & user info         │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│ Store token & user in localStorage   │
│ Update app state                     │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│ Fetch user expenses & display app    │
└──────────────────────────────────────┘
```

### Create Expense Flow
```
┌──────────────────────────┐
│ User fills ExpenseForm   │
│ (description, amount,    │
│  category, date)         │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────────┐
│ Form validation on client    │
│ Check required fields        │
└──────┬─────────────────────┘
       │
       ▼
┌────────────────────────────────────────┐
│ Call apiService.expenses.create()      │
│ with expense data & JWT token          │
└──────┬─────────────────────────────────┘
       │
       ▼
┌────────────────────────────────────────┐
│ POST /api/expenses                     │
│ Authorization: Bearer <token>          │
│ Body: expense data                     │
└──────┬─────────────────────────────────┘
       │
       ▼
┌────────────────────────────────────────┐
│ Server:                                │
│ 1. Verify JWT token                    │
│ 2. Extract user ID from token          │
│ 3. Validate expense data               │
│ 4. Create expense doc in MongoDB       │
│ 5. Return created expense              │
└──────┬─────────────────────────────────┘
       │
       ▼
┌────────────────────────────────────────┐
│ Frontend receives new expense          │
│ Add to expenses state array             │
│ Clear form inputs                       │
│ Display success notification            │
└────────────────────────────────────────┘
```

### Read Expenses Flow
```
┌──────────────────────────┐
│ App mounts or user logs  │
│ in                       │
└──────┬───────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│ Call apiService.expenses.getAll()    │
│ with JWT token                       │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│ GET /api/expenses                    │
│ Authorization: Bearer <token>        │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│ Server:                              │
│ 1. Verify JWT token                  │
│ 2. Extract user ID                   │
│ 3. Query expenses where userId       │
│    matches authenticated user         │
│ 4. Sort by date (newest first)       │
│ 5. Return expenses array             │
└──────┬───────────────────────────────┘
       │
       ▼
┌──────────────────────────────────────┐
│ Frontend receives expenses array      │
│ Update expenses state                 │
│ Render ExpenseList & ExpenseItems    │
└──────────────────────────────────────┘
```

### Update Expense Flow
```
┌──────────────────────────────┐
│ User clicks edit on expense  │
│ (or implementation adds it)  │
└──────┬───────────────────────┘
       │
       ▼
┌────────────────────────────────────┐
│ Call apiService.expenses.update()  │
│ with expense ID & updated data     │
└──────┬─────────────────────────────┘
       │
       ▼
┌────────────────────────────────────┐
│ PUT /api/expenses/:id              │
│ Authorization: Bearer <token>      │
│ Body: updated fields               │
└──────┬─────────────────────────────┘
       │
       ▼
┌────────────────────────────────────┐
│ Server:                            │
│ 1. Verify JWT token                │
│ 2. Find expense by ID              │
│ 3. Check if user owns expense      │
│ 4. Validate updated data           │
│ 5. Update expense in MongoDB       │
│ 6. Return updated expense          │
└──────┬─────────────────────────────┘
       │
       ▼
┌────────────────────────────────────┐
│ Frontend receives updated expense   │
│ Update in expenses state array      │
│ Display updated expense             │
└────────────────────────────────────┘
```

### Delete Expense Flow
```
┌──────────────────────────────────┐
│ User clicks delete button on      │
│ ExpenseItem                       │
└──────┬─────────────────────────────┘
       │
       ▼
┌──────────────────────────────────┐
│ Show confirmation dialog         │
│ "Are you sure?"                  │
└──────┬─────────────────────────────┘
       │
       ├─ No → Cancel operation
       │
       └─ Yes ──┐
                ▼
         ┌──────────────────────────────────────┐
         │ Call apiService.expenses.delete()    │
         │ with expense ID & JWT token          │
         └──────┬─────────────────────────────┘
                │
                ▼
         ┌──────────────────────────────────────┐
         │ DELETE /api/expenses/:id             │
         │ Authorization: Bearer <token>        │
         └──────┬─────────────────────────────┘
                │
                ▼
         ┌──────────────────────────────────────┐
         │ Server:                              │
         │ 1. Verify JWT token                  │
         │ 2. Find expense by ID                │
         │ 3. Check if user owns expense        │
         │ 4. Delete expense from MongoDB       │
         │ 5. Return confirmation               │
         └──────┬─────────────────────────────┘
                │
                ▼
         ┌──────────────────────────────────────┐
         │ Frontend receives confirmation       │
         │ Remove expense from state array      │
         │ Update display                       │
         └──────────────────────────────────────┘
```

## Technology Stack

### Frontend
- **React** 18.x - UI library
- **React DOM** - DOM rendering
- **Fetch API** - HTTP requests (no external library needed)
- **localStorage** - Client-side storage for tokens

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB/Mongoose** - Database & ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cors** - Cross-Origin Resource Sharing
- **dotenv** - Environment variable management

### Database
- **MongoDB Atlas** - Cloud database service

### Development Tools
- **npm** - Package manager
- **nodemon** - Development server auto-reload

## Request/Response Examples

### Request with Authentication Header
```
GET /api/expenses
Host: localhost:5000
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjUwN2YxZjc3YmNmODZjZDc5OTQzOTAxMSIsInVzZXJuYW1lIjoiam9obl9kb2UiLCJpYXQiOjE3MDQwMDAwMDAsImV4cCI6MTcwNDA4NjQwMH0.abcdefg123456789
Content-Type: application/json
```

### Error Response Example
```json
{
  "error": "Invalid credentials"
}
```

Status: 400

---

**Last Updated**: January 30, 2024
