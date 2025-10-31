
# Prompt Injection Testing Web App

## Overview
This project is designed for researching, demonstrating, and testing prompt injection vulnerabilities in AI systems. It provides a web interface for uploading files (such as PDFs) and interacting with backend logic that can be targeted by prompt injection attacks. The goal is to help developers, researchers, and security professionals understand and mitigate prompt injection risks.

**Warning:** This project is intentionally insecure and should only be used in isolated, non-production environments. Do NOT deploy or use with sensitive data.

## Features
- Upload files (PDFs) for prompt injection testing
- Frontend for crafting and sending custom prompts
- Backend for processing prompts and simulating vulnerable AI logic
- Example components for demonstrating attacks and defenses

## Project Structure
```
backend/         # Python backend (prompt processing, PDF handling)
  main.py
  pdf_processor.py
frontend/        # React frontend (UI for prompt crafting/testing)
  src/
   components/
    FileUploader.js
   App.js
   index.js
  public/
   index.html
README.md        # Project instructions (this file)
requirements.txt # Python dependencies
SECURITY.md      # Security notes and warnings
start.bat        # Batch file to start the app (customize as needed)
```

## Setup Instructions

### Backend (Python)
1. Install Python 3.8 or newer
2. (Recommended) Create and activate a virtual environment:
  ```powershell
  python -m venv venv
  .\venv\Scripts\activate
  ```
3. Install dependencies:
  ```powershell
  pip install -r requirements.txt
  ```
4. Start the backend server:
  ```powershell
  python backend/main.py
  ```

### Frontend (React)
1. Install Node.js (v16+ recommended)
2. Install frontend dependencies:
  ```powershell
  cd frontend
  npm install
  ```
3. Start the frontend server:
  ```powershell
  npm start
  ```

### Connecting Frontend and Backend
- Ensure both servers are running
- The frontend should be configured to send API requests to the backend (check proxy settings or API URLs)

## Usage
1. Open the frontend in your browser (usually http://localhost:3000)
2. Upload a PDF or enter a custom prompt
3. Observe how the backend processes the prompt and look for injection vulnerabilities
4. Use the UI to craft and test various prompt injection scenarios

## Security Warnings
- **Intentionally Vulnerable:** This app is for research and demonstration only. It is NOT safe for production or sensitive data.
- **Prompt Injection Risks:** Uploaded files and prompts may be used to exploit backend logic. Do not use with real credentials or confidential information.
- **Network Exposure:** Run only on localhost or in a secure, isolated environment.
- **No Authentication:** There is no user authentication or access control.
- **See `SECURITY.md` for more details.**

## Troubleshooting
- If you see errors, check that all dependencies are installed and correct versions are used
- Backend errors: check terminal running `main.py`
- Frontend errors: check browser console and terminal output

## Contribution
- Fork the repo, create a feature branch, and submit a pull request
- Add comments and documentation for new features



**This project is for educational and research purposes only. Use responsibly.**
