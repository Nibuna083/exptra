@echo off
REM Expense Tracker Quick Start Script for Windows

echo.
echo ====================================
echo     💰 Expense Tracker App
echo     Quick Start Script
echo ====================================
echo.

REM Check if backend .env exists
if not exist "backend\.env" (
    echo ❌ Error: backend\.env file not found!
    echo Please create backend\.env with your MongoDB URI
    echo.
    echo Example .env file:
    echo PORT=5000
    echo MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/?appName=appName
    echo JWT_SECRET=your_secret_key
    echo NODE_ENV=development
    echo.
    pause
    exit /b 1
)

echo ✅ Configuration found!
echo.
echo 📋 Starting both servers...
echo.

REM Start backend in a new window
echo Starting Backend Server on port 5000...
start "Expense Tracker Backend" cmd /k "cd backend && npm start"

REM Wait a bit for backend to start
timeout /t 3 /nobreak

REM Start frontend in a new window
echo Starting Frontend Server on port 3000...
start "Expense Tracker Frontend" cmd /k "cd frontend && npm start"

echo.
echo ====================================
echo ✨ Both servers are starting!
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo 📝 Check the terminal windows for output
echo ====================================
echo.
pause
