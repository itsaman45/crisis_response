# 🚨 Integrated Crisis Response Platform

A full‑stack crisis management system that enables:
- Citizen incident reporting
- Ward‑level handling with resource checks
- Automatic escalation to city level
- Centralized city dashboard

Built for hackathons / final‑year projects.

---

## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js
- MySQL
- Sequelize ORM

### Frontend
- React (Vite)
- Plain CSS (lightweight & fast)

---

## 📂 Project Structure

```text
project-root/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── config/
│   │   └── app.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
└── database.sql

```


---

## 🧱 Database Setup (IMPORTANT)

### Step 1: Create Database
Open MySQL and run:

```sql
SOURCE database.sql;
``` 
This will create the `crisis_response` database and necessary tables.
### Step 2: Configure .env
In `backend/.env`, set your database credentials:

DB_NAME=crisis_response
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_HOST=localhost
PORT=5000

### Step 3: Run Backend Server
In the `backend` directory, install dependencies and start the server:

```bash
cd backend
npm install
npm run dev

``` 
Expect the server to run on `http://localhost:5000`.
Expected Output:

MySQL connected successfully
Server running on port 5000

### Step 4: Run Frontend
In the `frontend` directory, install dependencies and start the React app:

```bash

cd frontend
npm install
npm run dev
```
Expect the app to run on `http://localhost:3000`.
Expected Output:

  VITE v4.0.0  ready in 300 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose

---#


