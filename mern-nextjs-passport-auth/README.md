# 🔐 AuthVault — Enterprise MERN & Next.js Passport.js Authentication Engine

**AuthVault** is a production-ready, full-stack authentication and user authorization system built with the **MERN Stack** (MongoDB, Express.js, React/Next.js 14, Node.js) and **Passport.js**. It features a dual-token JWT architecture (Access + Refresh Tokens in HTTP-Only cookies), Google OAuth 2.0 Single Sign-On (SSO), Nodemailer 6-digit OTP email verification, and Next.js Edge Middleware route guarding.

---

## 🚀 Architecture Overview

```mermaid
flowchart TD
    subgraph Client["Next.js 14 Frontend"]
        A[User Browser] -->|Requests| B[Edge Middleware]
        B -->|Unauthenticated| C[Login / Register Pages]
        B -->|Authenticated| D[Protected Dashboard /user/profile]
        A -->|OAuth Trigger| E[Google Sign-In Button]
    end

    subgraph Backend["Express & Passport.js Backend API"]
        F[Nodemailer OTP Dispatcher]
        G[Passport GoogleStrategy]
        H[Passport JWTStrategy]
        I[Auto Token Refresh Middleware]
    end

    subgraph Storage["Database & Tokens"]
        J[(MongoDB Database)]
        K[HTTP-Only Access Token Cookie - 15m]
        L[HTTP-Only Refresh Token Cookie - 5d]
    end

    C -->|POST /api/user/register| F
    F -->|Sends 6-digit OTP| A
    C -->|POST /api/user/login| H
    H -->|Generates Tokens| K & L
    E -->|GET /auth/google| G
    G -->|Callback & Sets Cookies| K & L
    D -->|Protected Requests| I
    I -->|Validates / Auto-renews Token| J
```

---

## ✨ Key Features

- 🛡️ **Dual-Token JWT Security**: Short-lived Access Tokens (15 min) for secure API requests, combined with Refresh Tokens (5 days) stored in database and HTTP-Only cookies.
- ⚡ **Silent Auto-Token Refresh**: Backend middleware seamlessly inspects token expiration and re-issues new tokens in the background without interrupting the user.
- 🌐 **Google OAuth 2.0 Single Sign-On**: One-click Google login using `passport-google-oauth20` that automatically registers or logs in users.
- 📧 **OTP Email Verification**: Time-sensitive 6-digit OTP verification via Nodemailer with 15-minute validity window.
- 🔑 **Cryptographic Password Reset**: Secure HMAC signed password reset links sent via email with time expiration.
- 🛡️ **Next.js Edge Middleware**: Route-level protection guarding `/user/*` endpoints and preventing unauthorized page flashes.
- 🎨 **Modern Glassmorphic UI**: Built with Tailwind CSS, sleek dark mode aesthetics, password reveal toggles, and live auth badges.
- 🔄 **Redux Toolkit & RTK Query**: Global state management with cached asynchronous API mutations and queries.

---

## 🛠️ Technology Stack

| Layer | Technologies Used |
| :--- | :--- |
| **Frontend** | Next.js 14 (App Router), React 18, Tailwind CSS, Redux Toolkit (RTK Query), Formik, Yup, JS-Cookie |
| **Backend** | Node.js, Express.js, Passport.js (`passport-jwt`, `passport-google-oauth20`), Mongoose, Bcrypt, JsonWebToken, Nodemailer, Cookie-Parser, CORS |
| **Database** | MongoDB (Local or MongoDB Atlas) |

---

## 📁 Directory Structure

```plaintext
mern-nextjs-passport-auth/
├── backend/                  # Express.js REST API & Passport Engine
│   ├── config/               # Passport JWT, Google OAuth & DB configs
│   ├── controllers/          # User authentication controller methods
│   ├── middlewares/          # Auto-token refresh & header middlewares
│   ├── models/               # User, Token & OTP Mongoose models
│   ├── routes/               # API endpoint routing
│   ├── utils/                # JWT generators, cookies & OTP dispatchers
│   ├── .env.example          # Backend environment variable template
│   ├── app.js                # Express app entry point
│   └── package.json          # Backend dependencies & scripts
│
├── frontend/                 # Next.js 14 App Router Application
│   ├── src/
│   │   ├── app/              # App router (Landing, Account & Dashboard)
│   │   ├── components/       # Navbar, UserSidebar & LoadingIndicator
│   │   ├── lib/              # Redux Store & RTK Query services
│   │   ├── validation/       # Formik & Yup validation schemas
│   │   └── middleware.js     # Next.js route protection middleware
│   ├── .env.local.example    # Frontend environment variable template
│   ├── tailwind.config.js    # Tailwind CSS configuration
│   └── package.json          # Frontend dependencies & scripts
│
├── package.json              # Root project runner (runs both servers)
└── README.md                 # Complete documentation & guide
```

---

## ⚙️ Getting Started

### 1. Prerequisites
- **Node.js**: v18.x or later
- **MongoDB**: MongoDB Community Server running locally or MongoDB Atlas connection string.

---

### 2. Backend Setup
1. Open a terminal in the `backend/` directory:
   ```bash
   cd backend
   npm install
   ```
2. Create a `.env` file (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```
3. Configure your `.env` variables:
   ```env
   PORT=8000
   NODE_ENV=development
   DATABASE_URL="mongodb://localhost:27017"
   FRONTEND_HOST="http://localhost:3000"

   # JWT Secrets
   JWT_ACCESS_TOKEN_SECRET_KEY="your_access_token_secret_key"
   JWT_REFRESH_TOKEN_SECRET_KEY="your_refresh_token_secret_key"
   SALT=10

   # Email (SMTP for OTP & Password Reset)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_gmail_app_password
   EMAIL_FROM=your_email@gmail.com

   # Google OAuth 2.0 (Google Cloud Console)
   GOOGLE_CLIENT_ID="your_google_client_id.apps.googleusercontent.com"
   GOOGLE_CLIENT_SECRET="your_google_client_secret"
   ```

---

### 3. Frontend Setup
1. Open a terminal in the `frontend/` directory:
   ```bash
   cd frontend
   npm install
   ```
2. Create `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```
3. Configure `NEXT_PUBLIC_BACKEND_URL`:
   ```env
   NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
   ```

---

### 4. Running the Project

You can run both backend and frontend together from the root directory:
```bash
# In project root:
npm run dev
```

Or run them individually:
```bash
# Backend (Port 8000):
npm run dev:backend

# Frontend (Port 3000):
npm run dev:frontend
```

Now open [http://localhost:3000](http://localhost:3000) in your browser!

---

## 📡 REST API Reference

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/user/register` | Public | Registers user and dispatches 6-digit verification OTP |
| `POST` | `/api/user/verify-email` | Public | Validates OTP and marks user account as verified |
| `POST` | `/api/user/login` | Public | Validates credentials and sets Access & Refresh cookies |
| `GET` | `/auth/google` | Public | Initiates Google OAuth2 authentication redirect |
| `GET` | `/auth/google/callback` | Public | Google OAuth callback; sets auth cookies and redirects |
| `POST` | `/api/user/refresh-token` | Public | Re-issues new access token using refresh token |
| `POST` | `/api/user/reset-password-link` | Public | Sends signed reset link to user email |
| `POST` | `/api/user/reset-password/:id/:token` | Public | Resets user password using verified signed token |
| `GET` | `/api/user/me` | Protected (JWT) | Retrieves authenticated user profile |
| `POST` | `/api/user/change-password` | Protected (JWT) | Updates user password |
| `POST` | `/api/user/logout` | Protected (JWT) | Invalidates refresh token and clears auth cookies |

---

## 🔒 Security Best Practices Implemented

1. **HTTP-Only Cookies**: Access and Refresh tokens cannot be accessed via JavaScript (`document.cookie`), preventing XSS token theft.
2. **Password Hashing**: Strong Bcrypt salting (10 rounds) ensures passwords are never stored in plaintext.
3. **Expiring Signed Links**: Password reset tokens combine user secret + timestamp to guarantee one-time validity.
4. **Token Blacklisting**: Logout blacklists the refresh token in the MongoDB collection to prevent reuse.
5. **CORS & Credentials**: Restricted CORS origin to `FRONTEND_HOST` with `credentials: true`.
