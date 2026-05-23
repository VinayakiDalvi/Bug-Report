# Bug Tracking & Severity Management System

A comprehensive backend API for managing software defects, tracking bug reports, and prioritizing issues by severity. This system is designed for QA engineers and SDET professionals to efficiently manage test automation results and bug tracking.

## Overview

This is a production-ready Node.js/Express backend application with PostgreSQL database integration, JWT-based authentication, and comprehensive bug tracking functionality. It demonstrates professional-level quality assurance infrastructure suitable for SDET (Software Development Engineer in Test) roles.

## Features

### Authentication & User Management
- User registration with email validation
- Secure login with JWT token-based authentication
- Password hashing with bcryptjs
- Token-based authorization for protected routes

### Bug Management
- Create and track software bugs/defects
- Categorize bugs by severity level (CRITICAL, HIGH, MEDIUM, LOW)
- Track bug status (REPORTED, IN_PROGRESS, RESOLVED, CLOSED)
- Assign bugs to specific affected components
- Add detailed descriptions and reproduction steps

### Bug Reporting
- QA engineers can create bug reports with detailed information
- Track severity and priority of issues
- Update bug status and severity as testing progresses
- Add notes and reproduction steps for developers
- User-specific bug report tracking

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT (jsonwebtoken)
- **Password Security**: bcryptjs
- **Input Validation**: Zod
- **Development**: Nodemon

## Project Structure

```
src/
├── controllers/       # Business logic for routes
├── middleware/        # Authentication & request validation
├── routes/           # API endpoints
├── validators/       # Input validation schemas
├── utils/            # Helper functions
├── config/           # Database configuration
└── server.js         # Express server setup
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - User login
- `GET /auth/logout` - User logout

### Bugs
- `GET /bugs` - Get all bugs
- `POST /bugs` - Create new bug
- `PUT /bugs/:id` - Update bug
- `DELETE /bugs/:id` - Delete bug

### Bug Reports
- `POST /bug-reports` - Create bug report
- `PUT /bug-reports/:id` - Update bug report status/severity
- `DELETE /bug-reports/:id` - Remove bug report

## Database Schema

### User Model
- id: UUID
- name: String
- email: String (unique)
- password: String (hashed)
- createdAt: DateTime

### Bug Model
- id: UUID
- title: String
- description: String (optional)
- severity: BugSeverity enum
- affectedComponent: String (optional)
- reportedBy: User relation
- createdAt: DateTime

### BugReport Model
- id: UUID
- userId: User relation
- bugId: Bug relation
- status: BugStatus enum
- severity: BugSeverity enum
- notes: String (optional)
- createdAt: DateTime
- updatedAt: DateTime

### Enums
**BugStatus**: REPORTED, IN_PROGRESS, RESOLVED, CLOSED
**BugSeverity**: CRITICAL, HIGH, MEDIUM, LOW

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables in `.env`:
   ```
   DATABASE_URL=your_postgresql_url
   NODE_ENV=development
   JWT_SECRET=your_secret_key
   JWT_EXPIRES_IN=7d
   ```

3. Run database migrations:
   ```bash
   npx prisma migrate dev
   ```

4. Start development server:
   ```bash
   npm run dev
   ```

The server will run on port 5001.

## Error Handling

- Comprehensive error responses with appropriate HTTP status codes
- Input validation using Zod schemas
- Graceful shutdown handling
- Unhandled promise rejection and exception management

## Security Features

- JWT-based authentication for protected routes
- Password hashing with bcryptjs
- Email validation
- User authorization checks on bug reports
- CORS and request validation middleware

## Performance Considerations

- Connection pooling for database efficiency
- Indexed unique constraints for fast lookups
- Cascade delete for referential integrity
- Async/await for non-blocking operations

---

**Note**: This project demonstrates professional-level backend development practices suitable for SDET and QA automation engineering roles.
