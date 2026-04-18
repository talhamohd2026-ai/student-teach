## Teacher-Student Management System

A responsive Teacher-Student Management System built with:
- Frontend: React (Vite), HTML, CSS, Bootstrap 5, JavaScript
- Backend: Java + Spring Boot
- Database: MySQL

### Features (matches your required flow)
- Teacher Registration & Login
- Teacher Dashboard (Add Student / View Students / My Profile / Logout)
- Add Student creates the student record **and** a student login account (stored in MySQL)
- View All Students with live Search by Name + Filter by Class
- Full CRUD for students (teacher only)
- Separate Student Login and Student Dashboard (student sees only their own info)
- Logout for both roles
- Backend-enforced authorization + MySQL-backed persistence

---

## Prerequisites
1. Java (recommended: JDK 21)
2. Node.js + npm
3. MySQL server

---

## Database setup (MySQL)
Create a database named:
- `teacher_student_db`

Then update these values in:
- `backend/src/main/resources/application.properties`
  - `spring.datasource.username`
  - `spring.datasource.password`

---

## Backend (Spring Boot)
1. Open terminal in `backend/`
2. Run:
   - `mvn spring-boot:run`

Backend runs on:
- `http://localhost:8080`

---

## Frontend (React + Vite)
1. Open terminal in `frontend/`
2. Run:
   - `npm install`
   - `npm run dev`

Frontend runs on:
- `http://localhost:5173`

---

## How to use the app
1. Go to the frontend URL.
2. Register a teacher.
3. Login as that teacher.
4. Add students (email + password) and share the credentials shown in the success message.
5. View/edit/delete students using the teacher dashboard.
6. Logout and login as a student using the created credentials.

---

## Notes
- JWT is used for authentication between frontend and backend.
- CORS is enabled for the frontend origin.
- All protected routes are enforced on the backend (`@PreAuthorize`).

