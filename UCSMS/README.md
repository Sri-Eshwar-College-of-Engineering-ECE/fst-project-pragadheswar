# Unified Civic Services Management System (UCSMS)

Full stack app for managing civic services like complaints, licenses, payments.

## Setup

### Backend
```bash
cd backend
npm install
npm run dev
```

Server runs on http://localhost:5000

### Frontend
```bash
cd frontend
npm install
npm run dev
```

App runs on http://localhost:5173

### Database
Install MongoDB locally. Set MONGODB_URI=mongodb://localhost:27017/ucsms in backend/.env

### Seed Data
```bash
cd backend
node seed.js
```

## Features
- User auth (Citizen/Admin/Staff)
- Service requests management
- Role-based dashboards

