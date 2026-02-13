# 🚨 Incident Engine & Runbooks System

A production-grade IT incident management system with real-time updates, automated runbooks, and a modern SRE dashboard.

## 🚀 Quick Start (2 Minutes)

### 1. Prerequisites

- Node.js v20+
- MongoDB (Running locally or on Atlas)

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env # Update MONGODB_URI and JWT_SECRET
npm run seed        # Populate test data
npm run dev         # Starts on http://localhost:5000
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm start           # Starts on http://localhost:3000
```

## 🏗 Features

- **Real-time Engine**: Live status updates and timeline events via Socket.io.
- **Automated Runbooks**: Step-by-step interactive playbooks with rollback support.
- **Incident Lifecycle**: Full CRUD for incidents with severity triage and service tracking.
- **Modern UI**: Dark-mode ready, mobile-responsive Tailwind design.
- **PWA Ready**: Offline caching and installable status.

## 🛠 Tech Stack

- **Frontend**: React, Tailwind CSS, React Query, Zustand, Socket.io-client.
- **Backend**: Node.js, Express, Mongoose, Socket.io, Multer.
- **Database**: MongoDB.

## 🎪 Testing

- **Login**: Use `test@test.com` with password `123`.
- **Health**: Check `http://localhost:5000/api/health` for system status.

---

_Built for Module D: Incident Engine & Runbooks Spec._
