# Hospital Management System (HMS) - Monorepo

A production-ready, full-stack Hospital Management System featuring a Node.js/Express backend, React frontend, and shared TypeScript types.

## 🏗 Project Structure

```text
HOSPITAL_MANAGMENT_SYSTEM/
├── apps/
│   ├── backend/          # Node.js + Express + MongoDB + TypeScript
│   ├── frontend/         # React + Vite + Tailwind (Transformed to @hms/frontend)
│   └── backend-java/     # Original Java backend (Reference)
├── packages/
│   └── shared/           # Shared TypeScript interfaces and enums
├── docker-compose.yml    # Full system orchestration
└── package.json          # Root workspace configuration
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v20+)
- Docker & Docker Compose
- MongoDB (if running locally without Docker)

### Installation
1. Install dependencies from the root:
   ```bash
   npm install
   ```

2. Start the development environment:
   ```bash
   # Start MongoDB using Docker
   docker-compose up -d mongodb

   # Run backend and frontend in dev mode
   npm run dev
   ```

3. Access the services:
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:8080`
   - Swagger Documentation: `http://localhost:8080/swagger-ui.html`

## 🛠 Tech Stack

- **Backend**: Node.js, Express, Mongoose, JWT, Winston, Swagger.
- **Frontend**: React, Vite, React Router, Context API, Axios.
- **Shared**: TypeScript (Shared types and enums).
- **Operations**: Docker, Docker Compose, GitHub Actions.

## 🔐 Security

- JWT-based authentication with Access and Refresh tokens.
- Role-Based Access Control (RBAC): `ADMIN`, `DOCTOR`, `RECEPTIONIST`, `PATIENT`.
- Helmet.js for secure HTTP headers.
- CORS configuration for frontend-backend communication.

## 📖 API Documentation

The backend includes full Swagger/OpenAPI documentation. Once the server is running, visit:
`http://localhost:8080/swagger-ui.html`
