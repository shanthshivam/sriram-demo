# Student Admin System

A simple student records admin panel built with **Next.js (App Router) + MySQL**.

## Features

- Admin login (single account, cookie-based session)
- List, search, add, edit, and delete students
- Fields: name, email, roll number, course, year/grade, phone, status (active/inactive)
- Server-side validation + unique email / roll number

## Prerequisites

- Node.js 18+ (you have v22)
- A running MySQL server

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment**

   Edit `.env.local` with your MySQL credentials and admin login:

   ```
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=student_admin

   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=admin123
   SESSION_SECRET=<a long random string>
   ```

3. **Create the database + table**

   ```bash
   npm run db:init
   ```

   (Or run `schema.sql` manually in your MySQL client.)

4. **Start the app**

   ```bash
   npm run dev
   ```

   Open http://localhost:3000 and log in with the credentials from `.env.local`
   (default `admin` / `admin123`).

## Project structure

```
app/
  api/auth/...        login & logout endpoints
  api/students/...    REST CRUD endpoints
  components/         Topbar, StudentsTable, StudentForm (client)
  login/page.tsx      login screen
  page.tsx            dashboard (students list)
  students/new        add form
  students/[id]/edit  edit form
lib/
  db.ts               MySQL connection pool
  auth.ts             session (JWT cookie) + credential check
middleware.ts         protects all pages/APIs behind login
schema.sql            database schema
scripts/init-db.mjs   applies schema.sql
```

## Production

```bash
npm run build
npm run start
```

Set a strong `SESSION_SECRET` and admin password before deploying.
