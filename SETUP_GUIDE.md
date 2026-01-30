# 💰 Expense Tracker - Full Stack Application

A modern full-stack expense tracking application with user authentication and CRUD operations using MongoDB Atlas, Express, React, and Node.js.

## 🚀 Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Add Expenses**: Create new expenses with description, amount, category, and date
- **View Expenses**: Display all expenses in a clean, organized list
- **Update Expenses**: Modify existing expense details
- **Delete Expenses**: Remove expenses from the database
- **Categorization**: Organize expenses by categories (Food, Transport, Entertainment, Utilities, Other)
- **Responsive UI**: Beautiful and intuitive user interface with emoji support

## 📋 Project Structure

```
expanse-tracker/
├── backend/
│   ├── db/
│   │   └── connection.js          # MongoDB connection setup
│   ├── models/
│   │   ├── User.js                # User schema
│   │   └── Expense.js             # Expense schema
│   ├── routes/
│   │   ├── auth.js                # Authentication routes (register, login)
│   │   └── expenses.js            # Expense CRUD routes
│   ├── server.js                  # Main server file
│   ├── package.json               # Backend dependencies
│   └── .env                       # Environment variables (MongoDB URI, JWT_SECRET)
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── apiService.js      # API client for backend communication
│   │   ├── components/
│   │   │   ├── Login.jsx          # Login/Registration component
│   │   │   ├── ExpenseForm.jsx    # Expense form component
│   │   │   ├── ExpenseItem.jsx    # Individual expense item component
│   │   │   ├── ExpenseList.jsx    # Expense list display component
│   │   │   └── Summary.jsx        # Expense summary component
│   │   ├── App.jsx                # Main app component
│   │   ├── index.css              # Global styles
│   │   └── index.js               # App entry point
│   ├── package.json               # Frontend dependencies
│   └── public/
│       └── index.html             # HTML template
└── README.md                       # This file
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account with cluster setup

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the backend folder with:
   ```
   PORT=5000
   MONGODB_URI=mongodb+srv://your_username:your_password@your_cluster.mongodb.net/?appName=appName
   JWT_SECRET=your_secret_key_here
   NODE_ENV=development
   ```

4. **Start the backend server**
   ```bash
   npm start
   ```
   The server will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   The app will open at `http://localhost:3000`

## 📡 API Endpoints

### Authentication Routes (`/api/auth`)
- **POST `/api/auth/register`**: Register a new user
  ```json
  {
    "username": "john_doe",
    "password": "password123"
  }
  ```

- **POST `/api/auth/login`**: Login user
  ```json
  {
    "username": "john_doe",
    "password": "password123"
  }
  ```

### Expense Routes (`/api/expenses`)
All expense routes require JWT token in Authorization header: `Bearer <token>`

- **GET `/api/expenses`**: Get all expenses for logged-in user
- **POST `/api/expenses`**: Create a new expense
  ```json
  {
    "description": "Grocery shopping",
    "amount": 45.50,
    "category": "Food",
    "date": "2024-01-30"
  }
  ```

- **PUT `/api/expenses/:id`**: Update an expense
  ```json
  {
    "description": "Updated description",
    "amount": 50.00,
    "category": "Food",
    "date": "2024-01-30"
  }
  ```

- **DELETE `/api/expenses/:id`**: Delete an expense

## 📊 Database Schema

### User Model
```javascript
{
  _id: ObjectId,
  username: String (unique, required),
  password: String (hashed, required),
  createdAt: Date
}
```

### Expense Model
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to User),
  description: String (required),
  amount: Number (required),
  category: String (enum: Food, Transport, Entertainment, Utilities, Other),
  date: Date,
  createdAt: Date
}
```

## 🔐 Security Features

- **Password Hashing**: Passwords are hashed using bcryptjs
- **JWT Authentication**: Secure token-based authentication
- **Protected Routes**: Expense endpoints require valid JWT token
- **User Data Isolation**: Users can only access their own expenses

## 🎨 Features Breakdown

### CRUD Operations

#### Create (C)
- Users can add new expenses via the ExpenseForm component
- Data is validated on both client and server side
- Expenses are saved to MongoDB with automatic timestamps

#### Read (R)
- Expenses are fetched from the database on component mount
- Real-time display of user's expenses
- Data is automatically refreshed when expenses are modified

#### Update (U)
- Users can modify existing expense details
- Changes are validated and persisted to MongoDB
- UI updates immediately upon successful update

#### Delete (D)
- Users can remove expenses with a confirmation prompt
- Deleted expenses are removed from both database and UI
- Soft delete support can be added if needed

## 🚀 Running the Application

### In Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

The application will be accessible at `http://localhost:3000`

## 📦 Dependencies

### Backend
- `express`: Web framework
- `cors`: Cross-Origin Resource Sharing
- `mongoose`: MongoDB ODM
- `bcryptjs`: Password hashing
- `jsonwebtoken`: JWT authentication
- `dotenv`: Environment variable management
- `nodemon`: Development auto-reload (dev)

### Frontend
- `react`: UI library
- `react-dom`: React DOM rendering

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB URI in `.env` is correct
- Check network access settings in MongoDB Atlas (IP whitelist)
- Verify username and password are URL-encoded if they contain special characters

### CORS Issues
- Ensure backend CORS is configured correctly
- Check that frontend API_BASE_URL matches the backend URL

### Port Already in Use
- Change PORT in `.env` file (default is 5000)
- Or kill the process using the port

## 📝 Future Enhancements

- Monthly/yearly statistics dashboard
- Expense filtering and search
- Budget limit alerts
- Export expenses to CSV/PDF
- Recurring expenses
- Multiple categories with custom colors
- Dark mode support
- Mobile app version

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Happy Expense Tracking! 💰✨**
