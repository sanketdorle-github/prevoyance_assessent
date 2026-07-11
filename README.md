# 📋 Team Task Management Portal

A full-stack **Task Management Portal** built with **React, Vite, Node.js, Express.js, and PostgreSQL**. The application provides complete CRUD functionality for managing project tasks, including search, filtering, pagination, validation, and a responsive user interface.

---

## ✨ Features

- ✅ View all tasks
- ➕ Create new tasks
- ✏️ Update existing tasks
- ❌ Delete tasks
- 🔍 Search tasks by title
- 🎯 Filter tasks by Status and Priority
- 📄 Pagination
- 📱 Fully responsive design
- ⚡ Client-side and server-side validation
- 🗄️ PostgreSQL database integration
- 🚀 RESTful API architecture

---

## 🛠️ Tech Stack

### Frontend

- React 18
- Vite
- Tailwind CSS
- React Router DOM
- Context API + useReducer
- Fetch API
- Lucide React

### Backend

- Node.js
- Express.js
- PostgreSQL
- pg (node-postgres)
- express-validator
- dotenv
- cors

---

## 📂 Project Structure

```text
team-task-management-portal/
│
├── frontend/
├── backend/
├── screenshots/
│   ├── home-page.png
│   └── create-task.png
└── README.md
```

---

# 📸 Screenshots

## 🏠 Home Page

> Save your homepage screenshot as:

```
screenshots/home-page.png
```

![Home Page](./frontend/src/assets/s1.png)

---

## ➕ Create Task

> Save your create task modal screenshot as:

```
screenshots/create-task.png
```

![Create Task](./frontend/src/assets/s2.png)

---

# 🚀 Getting Started

## Prerequisites

Before running the project, install the following:

- Node.js (v18+ recommended)
- npm
- PostgreSQL

---

## 1️⃣ Clone the Repository

```bash
git clone <repository-url>
cd team-task-management-portal
```

---

# 2️⃣ Backend Setup

Navigate to the backend folder.

```bash
cd backend
```

### Install Dependencies

```bash
npm install
```

### Create Environment Variables

Create a file named:

```text
backend/.env
```

Add the following:

```env
PORT=5000
NODE_ENV=development

# PostgreSQL connection
DB_HOST=localhost
DB_PORT=5432
DB_NAME=task_management
DB_USER=postgres
DB_PASSWORD=postgres
Replace:

- `YOUR_USERNAME` with your PostgreSQL username.
- `YOUR_PASSWORD` with your PostgreSQL password.

---

### Create the Database

Create a PostgreSQL database named:

```text
task_management
```

Run the schema file to create the required table and sample data.

```bash
psql -d task_management -f db/schema.sql
```

---

### Start the Backend Server

Development mode

```bash
npm run dev
```

Production mode

```bash
npm start
```

Backend runs at:

```
http://localhost:5000
```

Health Check:

```
GET http://localhost:5000/api/health
```

---

# 3️⃣ Frontend Setup

Open another terminal.

Navigate to the frontend folder.

```bash
cd frontend
```

### Install Dependencies

```bash
npm install
```

### Create Environment Variables

Create a file named:

```text
frontend/.env
```

Add:

```env
VITE_API_URL=http://localhost:5000/api
```

If your backend is hosted elsewhere, update this URL accordingly.

---

### Start the Frontend

```bash
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

# 🌐 API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/health` | Health Check |
| GET | `/api/tasks` | Fetch all tasks |
| GET | `/api/tasks/:id` | Fetch a task by ID |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

---

# 📋 Validation Rules

- **Title:** Required (3–150 characters)
- **Description:** Required
- **Status:** `Pending`, `In Progress`, `Completed`
- **Priority:** `Low`, `Medium`, `High`
- **Due Date:** Optional, but cannot be in the past

---

# 🔒 Security

- Parameterized SQL queries to prevent SQL Injection
- Request validation using express-validator
- Centralized error handling
- Environment variables for configuration

---

# 📱 Responsive Design

- 💻 Desktop: Responsive data table
- 📱 Mobile: Card-based task layout

---

# 📄 Available Scripts

## Backend

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

Run production server

```bash
npm start
```

---

## Frontend

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

Build production files

```bash
npm run build
```

Preview production build

```bash
npm run preview
```

---

# 📁 Environment Variables

## Backend (`backend/.env`)

```env
PORT=5000
DATABASE_URL=postgresql://YOUR_USERNAME:YOUR_PASSWORD@localhost:5432/task_management
```

## Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

---

# 👨‍💻 Author

**Sanket Dorle**

GitHub: [https://github.com/your-github-username](https://github.com/sanketdorle-github/prevoyance_assessent)

---

# 📄 License

This project is licensed under the MIT License.
