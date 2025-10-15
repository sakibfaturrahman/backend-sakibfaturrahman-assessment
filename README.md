# 🧠 TECHNICAL ASSESSMENT  
### Software Development Recruitment — Backend Developer  
### Project: Task Management API  
Author: **Sakib Faturrahman**

---

## 📘 Overview
Task Management API adalah RESTful backend service yang dikembangkan sebagai bagian dari technical assessment untuk posisi **Backend Developer**.  
API ini dirancang untuk mengelola tugas (tasks) dengan fitur CRUD, autentikasi JWT, rate limiting, dan validasi input.  
Proyek ini dibangun dengan prinsip clean architecture, separation of concerns, dan praktik keamanan dasar.

---

## ⚙️ Tech Stack
| Layer | Technology |
|-------|-------------|
| **Runtime** | Node.js (v22) |
| **Framework** | Express.js |
| **Database** | MongoDB (Mongoose ODM) |
| **Auth** | JSON Web Token (JWT) |
| **Validation** | express-validator |
| **Security & Utilities** | bcrypt, express-rate-limit, helmet |
| **Dev Tools** | nodemon, dotenv, ESLint |
| **Version Control** | Git & GitHub |

---

## 🧩 Features

### 👥 User Authentication
- Signup & Login dengan validasi email unik.
- Password hashing menggunakan bcrypt.
- Access Token & Refresh Token dengan JWT.
- Refresh token disimpan terpisah di database.
- Logout (revoke refresh token).

### ✅ Task Management
- Create, Read, Update, Delete (CRUD) untuk tasks.
- Field utama: `title`, `priority`, `dueDate`, `status`, `createdBy`.
- Validasi input menggunakan express-validator.
- Semua endpoint task memerlukan autentikasi.

### 🛡️ Security
- JWT Authentication middleware.
- Rate Limiting untuk mencegah brute-force attack.
- Hidden environment variables melalui `.env`.
- Password disimpan dalam bentuk hash (tidak plaintext).

---

## 🧱 Project Structure
src/
┣ config/
┃ ┣ database.js # Koneksi ke MongoDB
┃ ┗ index.js # Konfigurasi environment & app
┣ controllers/
┃ ┣ auth.controller.js # Controller untuk auth routes
┃ ┗ task.controller.js # Controller untuk task routes
┣ middlewares/
┃ ┣ auth.middleware.js # Middleware autentikasi JWT
┃ ┣ rate.middleware.js # Rate limiter
┃ ┗ role.middleware.js # Role-based access
┣ models/
┃ ┣ user.model.js # Schema user
┃ ┣ task.model.js # Schema task
┃ ┗ token.model.js # Schema refresh token
┣ repositories/
┃ ┣ user.repo.js # Abstraksi database user
┃ ┗ task.repo.js # Abstraksi database task
┣ routes/
┃ ┗ index.js # Routing utama API
┣ services/
┃ ┣ auth.service.js # Logika bisnis autentikasi
┃ ┗ task.service.js # Logika bisnis task
┣ seeds/
┃ ┗ seed.js # Seeder untuk admin default
┗ app.js # Entry point aplikasi


---

## 🧪 API Endpoints

### 🔐 Auth Routes
| Method | Endpoint | Description |
|--------|-----------|-------------|
| `POST` | `/api/auth/signup` | Register user baru |
| `POST` | `/api/auth/login` | Login dan dapatkan access token |
| `POST` | `/api/auth/refresh` | Refresh access token |
| `POST` | `/api/auth/logout` | Logout (hapus refresh token) |

### 🗂️ Task Routes *(JWT Protected)*
| Method | Endpoint | Description |
|--------|-----------|-------------|
| `GET` | `/api/tasks` | Ambil semua tasks milik user |
| `GET` | `/api/tasks/:id` | Ambil detail task |
| `POST` | `/api/tasks` | Tambah task baru |
| `PUT` | `/api/tasks/:id` | Update task |
| `DELETE` | `/api/tasks/:id` | Hapus task |

---

## ⚙️ Installation

### 1️⃣ Clone Repository
```bash
git clone https://github.com/sakibfaturrahman/backend-sakibfaturrahman-assessment.git
cd backend-sakibfaturrahman-assessment

npm install

PORT=3000
NODE_ENV=development
MONGO_URI=your_mongodb_uri

JWT_ACCESS_SECRET=supersecretaccesstoken12345
JWT_REFRESH_SECRET=supersecretrefreshtoken67890
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

DEFAULT_ADMIN_EMAIL=admin@taskapi.local
DEFAULT_ADMIN_PASSWORD=Admin123!
DEFAULT_ADMIN_ROLE=admin

RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100

npm run dev
```
