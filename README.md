# Task Manager API

A mini REST API for managing tasks, built with **Express.js**, **MySQL**, and **JWT authentication**. Supports role-based access control (RBAC) with `admin` and `user` roles.

---

## How the Code works (Architecture Flow)
Here is a diagram showing how the data flows from the client to the database:

![Architecture Flow](./Task-1_my_solution.svg)

---

## How to Set It Up

1. **Install packages**:
   ```bash
   npm install
   ```

2. **Database setup**:
   Start your MySQL server. Run this command in your terminal to build the tables and database:
   ```bash
   mysql -u root -p < db/schema.sql
   ```
   *Note: This will also make a test admin user (Email: `admin@test.com`, Password: `admin123`).*

3. **Environment configuration**:
   Create a `.env` file from the `.env.example` file and write your database password:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=taskmanager
   JWT_SECRET=some_secret_key
   JWT_EXPIRES_IN=7d
   ```

4. **Run the server**:
   ```bash
   npm run dev
   ```

---

## API Endpoints & Postman Screenshots

### 1. Register User (POST `/api/auth/register`)
Create a new account. By default, it registers as a normal `user`.
* **Request Body (JSON):**
  ```json
  { "name": "John Doe", "email": "john@test.com", "password": "user123" }
  ```

### 2. Login User (POST `/api/auth/login`)
Login to get a JWT token. Use this token in the header of task routes.
* **Request Body (JSON):**
  ```json
  { "email": "admin@test.com", "password": "admin123" }
  ```
* **Postman Proof:**
![Login Screenshot](./auth-login-postman-screenshot.png)

---

### 3. Create Task (POST `/api/tasks`)
Create a new task. (Requires `Authorization: Bearer <token>` in Header).
* **Request Body (JSON):**
  ```json
  { "title": "My First Task", "description": "Doing some work", "status": "pending" }
  ```
* **Postman Proof:**
![Add Task Screenshot](./add-task-postman-screenshot.png)

---

### 4. Get Tasks (GET `/api/tasks`)
View tasks. (Requires `Authorization: Bearer <token>` in Header).
* **Role behavior:**
  * **Admin:** Can see and manage tasks of all users.
  * **User:** Can only see and manage their own tasks.
* **Postman Proof:**
![View Task Screenshot](./view-task-postman-screenshot.png)

## Design Decisions

We made some important choices to keep the project clean, fast, and secure:

1. **Using Raw SQL (No Heavy ORM):**
   * *What we did:* We wrote raw SQL queries using `mysql2/promise` instead of using heavy libraries like Prisma or Sequelize.
   * *Why:* Raw SQL is super fast and lightweight. It shows we understand how databases work without relying on big, auto-generated libraries.


2. **Foreign Keys and Database Cascade:**
   * *What we did:* We linked `tasks.owner_id` to `users.id` with `ON DELETE CASCADE`.
   * *Why:* This prevents "ghost" tasks. If a user deletes their account, all their tasks are deleted automatically from the database.

---

## Trade-offs & Future Improvements

To keep this mini-project simple, we had to make some trade-offs. Here is what we would improve with more time:

* **Basic Validation vs. Express-Validator:**
   * *Trade-off:* Right now, we only check if fields are empty.
   * *Improvement:* In a real app, we should use `express-validator` to check if emails are valid and if passwords are strong.
* **Loading All Tasks vs. Pagination:**
   * *Trade-off:* Currently, `GET /api/tasks` loads every single task from the database.
   * *Improvement:* If there are millions of tasks, this will crash the server. We should add pagination (like `LIMIT 10 OFFSET 0`) to load tasks in small pages.
* **Single JWT vs. Refresh Tokens:**
   * *Trade-off:* Our JWT token is active for 7 days. If someone steals it, they can access the account for 7 days.
   * *Improvement:* We should use short-lived access tokens (like 15 minutes) and a secure refresh token stored in the database.
* **No Rate Limiter:**
   * *Trade-off:* Users can spam our login/register endpoints millions of times.
   * *Improvement:* We should add `express-rate-limit` to block IP addresses if they try to log in too many times.


