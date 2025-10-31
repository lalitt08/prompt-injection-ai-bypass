@echo off
echo Starting Backend Server...
call venv\Scripts\activate.bat
cd backend
python main.py
pause