# Task Manager Application

A full-stack task management application built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- ✅ Create, read, update, and delete tasks
- 🏷️ Categorize tasks with tags
- 📅 Set due dates and priorities
- ✔️ Mark tasks as complete/incomplete
- 🔍 Search and filter tasks
- 🎨 Clean and responsive UI
- 🔐 User authentication with JWT

## Tech Stack

**Frontend:**
- React 18
- React Router for navigation
- Axios for API calls
- TailwindCSS for styling
- Context API for state management

**Backend:**
- Node.js & Express
- MongoDB with Mongoose
- JWT for authentication
- bcrypt for password hashing
- Express Validator for input validation

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Backend Setup

```bash
cd server
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

### Frontend Setup

```bash
cd client
npm install
npm start
```

## Environment Variables

### Server (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_jwt_secret_here
NODE_ENV=development
```

### Client (.env)
```
mongodb+srv://st16912_db_user:cYHxsVSFlRvyKKbp@cluster0.psqdnne.mongodb.net/?appName=Cluster0
```

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user

### Tasks
- GET `/api/tasks` - Get all tasks
- GET `/api/tasks/:id` - Get single task
- POST `/api/tasks` - Create task
- PUT `/api/tasks/:id` - Update task
- DELETE `/api/tasks/:id` - Delete task

## Screenshots

![Dashboard](screenshots/dashboard.png)
![Task Details](screenshots/task-details.png)

## License

MIT
