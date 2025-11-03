# Task Manager - Quick Start

## Prerequisites
- MongoDB must be running: `brew services start mongodb-community`

## Starting the Application

### Terminal 1 - Backend (Server)
```bash
cd ~/Desktop/Portfolio/portfolio-projects/task-manager/server
npm run dev
```
✅ Wait for: "Server running on port 5001" and "MongoDB connected successfully"

### Terminal 2 - Frontend (Client)
```bash
cd ~/Desktop/Portfolio/portfolio-projects/task-manager/client
npm start
```
✅ Browser opens automatically at http://localhost:3000

## Stopping the Application
- Press `Ctrl+C` in each terminal

## Troubleshooting
- If port 5001 is in use: `lsof -ti:5001 | xargs kill -9`
- If MongoDB isn't running: `brew services start mongodb-community`
- Check MongoDB status: `brew services list | grep mongodb`
