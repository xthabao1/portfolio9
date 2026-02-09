@echo off
echo ================================
echo  DARK PORTFOLIO - Starting...
echo ================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Python is not installed!
    echo Please install Python from https://www.python.org/downloads/
    pause
    exit /b 1
)

echo [1/3] Installing dependencies...
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
if %errorlevel% neq 0 (
    echo ERROR: Failed to install dependencies!
    pause
    exit /b 1
)

echo.
echo [2/3] Starting backend server...
echo Backend will run at: http://localhost:5000
echo.
echo IMPORTANT: Keep this window open!
echo.
echo [3/3] Opening browser...
timeout /t 2 /nobreak >nul

start http://localhost:8000

echo.
echo ================================
echo  Server is running!
echo  Backend: http://localhost:5000
echo  Frontend: http://localhost:8000
echo  Admin Password: admin123
echo ================================
echo.
echo Press Ctrl+C to stop the server
echo.

REM Start both backend and frontend servers
start /B python app.py
python -m http.server 8000
