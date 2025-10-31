@echo off
echo Starting Inject My PDF Application...
echo.

echo Installing Python dependencies...
pip install -r requirements.txt

echo.
echo Starting backend server...
start "Backend" cmd /k "cd backend && python main.py"

echo.
echo Installing frontend dependencies...
cd frontend
call npm install

echo.
echo Starting frontend development server...
start "Frontend" cmd /k "npm start"

echo.
echo Application is starting...
echo Backend: http://localhost:8001
echo Frontend: http://localhost:3000
echo.
pause