# 📋 Attendance Management System

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.116-009688?logo=fastapi&logoColor=white)
![Python](https://img.shields.io/badge/Python-3.13-3776AB?logo=python&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-17-4169E1?logo=postgresql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Authentication-black?logo=jsonwebtokens)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?logo=bootstrap&logoColor=white)
![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy-2.x-red)

A full-stack **Attendance Management System** built with **React.js**, **FastAPI**, and **PostgreSQL**. The application enables administrators to manage employees, record attendance, monitor attendance statistics, and view dashboard analytics through a secure JWT-based authentication system.

---

## 🚀 Features

### 🔐 Authentication
- JWT Authentication
- Secure Login
- Role-Based Access Control (Admin/User)
- Protected Routes

### 👨‍💼 Employee Management
- Add Employee
- Edit Employee
- Delete Employee
- View Employee Details
- Search Employees
- Pagination
- Sorting

### 🕒 Attendance Management
- Mark Attendance
- View Attendance Records
- Employee Attendance History
- Attendance Summary
- Attendance Status (Present, Absent, Half-Day, Leave)

### 📊 Dashboard
- Total Employees
- Active Employees
- Present Today
- Absent Today
- Department-wise Employee Count
- Department Distribution Chart

---

# 🛠 Technology Stack

## Frontend
- React.js
- React Router DOM
- Bootstrap 5
- Axios
- React Icons
- React Toastify
- Chart.js

## Backend
- FastAPI
- SQLAlchemy
- Pydantic
- JWT Authentication
- Uvicorn

## Database
- PostgreSQL

---

# 📁 Project Structure

```text
attendance-management-system/
│
├── backend/
│   ├── app/
│   ├── routers/
│   ├── core/
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── services/
│   ├── public/
│   └── package.json
│
├── database/
│   └── attendance_management.sql
│
├── screenshots/
│
├── README.md
└── .gitignore
```

---

# ⚙️ Installation

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/attendance-management-system.git

cd attendance-management-system
```

---

## 2️⃣ Backend Setup

```bash
cd backend

python -m venv venv
```

### Windows

```bash
venv\Scripts\activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

### Configure Environment

Create a `.env` file inside the **backend** folder.

Example:

```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/attendance_management

SECRET_KEY=your_secret_key

ALGORITHM=HS256

ACCESS_TOKEN_EXPIRE_MINUTES=60
```

---

### Run Backend

```bash
uvicorn app.main:app --reload
```

Backend runs at

```
http://localhost:8000
```

Swagger

```
http://localhost:8000/docs
```

---

## 3️⃣ Frontend Setup

```bash
cd frontend

npm install
```

Run

```bash
npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

# 🗄 Database Setup

Create a PostgreSQL database

```
attendance_management
```

Execute

```
database/attendance_management.sql
```

---

# 👤 Default Admin Login

| Username | Password |
|----------|----------|
| admin | admin123 |

---

# 🔗 API Endpoints

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | /login |

---

## Employee APIs

| Method | Endpoint |
|---------|----------|
| GET | /employees |
| GET | /employees/{id} |
| POST | /employees |
| PUT | /employees/{id} |
| DELETE | /employees/{id} |

---

## Attendance APIs

| Method | Endpoint |
|---------|----------|
| POST | /attendance |
| GET | /attendance |
| GET | /attendance/history/{employee_id} |
| GET | /attendance/summary |

---

## Dashboard APIs

| Method | Endpoint |
|---------|----------|
| GET | /dashboard |

---

# 📸 Screenshots

## Login

> Add `screenshots/login.png`

---

## Dashboard

> Add `screenshots/dashboard.png`

---

## Employee Management

> Add `screenshots/employees.png`

---

## Attendance Management

> Add `screenshots/attendance.png`

---

## Swagger API

![Swagger API](screenshots/swagger.png)

---

## 📸 Project Preview

| Login | Dashboard |
|--------|-----------|
| ![](screenshots/login.png) | ![](screenshots/dashboard.png) |

| Employee Management | Attendance Management |
|---------------------|-----------------------|
| ![](screenshots/employees.png) | ![](screenshots/attendance.png) |


# ✨ Implemented Features

- ✅ JWT Authentication
- ✅ Role-Based Authorization
- ✅ Employee CRUD
- ✅ Attendance CRUD
- ✅ Dashboard Statistics
- ✅ Search
- ✅ Pagination
- ✅ Sorting
- ✅ Toast Notifications
- ✅ Responsive Bootstrap UI
- ✅ Swagger Documentation

---

# 🚀 Future Enhancements

- Export Attendance to CSV/Excel
- Docker Support
- Cloud Deployment (AWS/Azure)
- Unit Testing
- Email Notifications
- Dark Mode

---

# 👨‍💻 Author

**Vignesh R**

GitHub: https://github.com/InternDevops

LinkedIn: https://linkedin.com/in/vignesh-r-353a1126b

---

# 📜 License

This project is developed for educational and learning purposes.