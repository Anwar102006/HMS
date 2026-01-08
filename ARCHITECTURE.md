# System Architecture - Hospital Management System

## Overview
The system is designed as a **Monorepo** to ensure type safety, consistency, and ease of deployment between the frontend and backend.

## Monorepo Strategy
We use **NPM Workspaces** and **Turbo** to manage dependencies and build processes across multiple packages.

### Components:
1.  **@hms/shared**: Contains shared TypeScript interfaces, enums, and constants used by both frontend and backend.
2.  **@hms/backend-node**: A RESTful API built with Node.js and Express.
    - **Database**: MongoDB with Mongoose ODM.
    - **Auth**: JWT (Access/Refresh token pattern).
    - **Documentation**: Swagger/OpenAPI.
3.  **@hms/frontend**: A modern React application optimized with Vite.

## Backend Architecture
The backend follows a modular **Controller-Service-Model** pattern (logic currently combined in controllers for simplicity in this transformation phase).

### Key Modules:
- **Auth**: Handles user registration, login, and token management.
- **Doctors**: Manages doctor profiles and availability.
- **Patients**: Handles patient registration and medical records.
- **Appointments**: Manages scheduling and status transitions.
- **Billing**: Handles invoice generation and payments.

## Database Schema (MongoDB)
- **Users**: Core user accounts with role-based access.
- **Doctors**: Extended user details for medical professionals.
- **Patients**: Extended user details for patients.
- **Appointments**: Linking doctors and patients with time-slots.
- **Invoices**: Financial records linked to appointments or treatments.

## Deployment Strategy
The system is fully containerized using **Docker**.
- **Multi-stage builds** ensure small, optimized production images.
- **Docker Compose** orchestrates the frontend, backend, and database for local and production-like environments.

## Maintenance and Scalability
- **Logging**: Centralized logging with Winston (Console + File).
- **Error Handling**: Standardized API response format with global middleware.
- **Type Safety**: Shared package ensures that API contracts are never broken between teams.
