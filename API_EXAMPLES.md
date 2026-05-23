# Bug Tracking System - API Examples & Testing Guide

## Base URL
```
http://localhost:5001
```

---

## 🔐 Authentication Endpoints (Public)

### Register User
```bash
POST /auth/register
Content-Type: application/json

{
  "name": "Alice Smith",
  "email": "alice@example.com",
  "password": "SecurePass123"
}
```

**Response (201)**:
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
      "name": "Alice Smith",
      "email": "alice@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Login User
```bash
POST /auth/login
Content-Type: application/json

{
  "email": "alice@example.com",
  "password": "SecurePass123"
}
```

**Response (200)**:
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
      "email": "alice@example.com"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Logout User
```bash
GET /auth/logout

Response (200):
{
  "status": "success",
  "message": "Logged out successfully"
}
```

---

## 🐛 Bug Endpoints (Protected - Requires Auth Token)

All bug endpoints require `Authorization: Bearer {TOKEN}` header

### Get All Bugs
```bash
GET /bugs
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Optional Query Parameters**:
- `page=1` - Page number (default: 1)
- `limit=10` - Results per page (default: 10)
- `severity=HIGH` - Filter by severity (CRITICAL, HIGH, MEDIUM, LOW)

**Response (200)**:
```json
{
  "status": "success",
  "data": {
    "bugs": [
      {
        "id": "550e8400-e29b-41d4-a716-446655440000",
        "title": "Login button not responding on mobile",
        "description": "The login button fails to respond when tapped on iOS devices",
        "severity": "HIGH",
        "affectedComponent": "Authentication Module",
        "reportedBy": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
        "createdAt": "2024-05-22T09:18:03.105Z",
        "reporter": {
          "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
          "name": "Alice Smith",
          "email": "alice@example.com"
        },
        "reports": [
          {
            "id": "650e8400-e29b-41d4-a716-446655440111",
            "userId": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
            "status": "REPORTED",
            "severity": "HIGH"
          }
        ]
      }
    ],
    "pagination": {
      "total": 25,
      "page": 1,
      "limit": 10,
      "pages": 3
    }
  }
}
```

### Create Bug
```bash
POST /bugs
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "title": "Database connection timeout",
  "description": "API fails to connect to database when load exceeds 1000 concurrent users",
  "severity": "CRITICAL",
  "affectedComponent": "Database Layer"
}
```

**Response (201)**:
```json
{
  "status": "success",
  "data": {
    "bug": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Database connection timeout",
      "description": "API fails to connect to database when load exceeds 1000 concurrent users",
      "severity": "CRITICAL",
      "affectedComponent": "Database Layer",
      "reportedBy": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
      "createdAt": "2024-05-22T10:11:13.180Z",
      "reporter": {
        "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
        "name": "Alice Smith",
        "email": "alice@example.com"
      }
    }
  },
  "message": "Bug reported successfully"
}
```

### Update Bug
```bash
PUT /bugs/550e8400-e29b-41d4-a716-446655440000
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "severity": "CRITICAL",
  "description": "Database connection timeout occurs when load exceeds 1000 concurrent users. Connection pool exhausted."
}
```

**Response (200)**:
```json
{
  "status": "success",
  "data": {
    "bug": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Database connection timeout",
      "description": "Database connection timeout occurs when load exceeds 1000 concurrent users. Connection pool exhausted.",
      "severity": "CRITICAL",
      "affectedComponent": "Database Layer",
      "reportedBy": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
      "createdAt": "2024-05-22T10:11:13.180Z",
      "reporter": {
        "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
        "name": "Alice Smith",
        "email": "alice@example.com"
      },
      "reports": []
    }
  },
  "message": "Bug updated successfully"
}
```

### Delete Bug
```bash
DELETE /bugs/550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200)**:
```json
{
  "status": "success",
  "message": "Bug deleted successfully"
}
```

---

## 📋 Bug Report Endpoints (Protected)

### Add Bug Report
```bash
POST /bug-reports
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "bugId": "550e8400-e29b-41d4-a716-446655440000",
  "status": "REPORTED",
  "severity": "CRITICAL",
  "notes": "Steps to reproduce: 1. Deploy app to staging 2. Load test with 1500 concurrent users 3. Observe connection errors in logs"
}
```

**Response (201)**:
```json
{
  "status": "success",
  "data": {
    "bugReport": {
      "id": "750e8400-e29b-41d4-a716-446655440222",
      "userId": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
      "bugId": "550e8400-e29b-41d4-a716-446655440000",
      "status": "REPORTED",
      "severity": "CRITICAL",
      "notes": "Steps to reproduce: 1. Deploy app to staging 2. Load test with 1500 concurrent users 3. Observe connection errors in logs",
      "createdAt": "2024-05-22T10:11:13.180Z",
      "updatedAt": "2024-05-22T10:11:13.180Z"
    }
  }
}
```

### Update Bug Report
```bash
PUT /bug-reports/750e8400-e29b-41d4-a716-446655440222
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

{
  "status": "IN_PROGRESS",
  "severity": "CRITICAL",
  "notes": "Backend team assigned. Investigating connection pool configuration."
}
```

**Response (200)**:
```json
{
  "status": "success",
  "data": {
    "bugReport": {
      "id": "750e8400-e29b-41d4-a716-446655440222",
      "userId": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
      "bugId": "550e8400-e29b-41d4-a716-446655440000",
      "status": "IN_PROGRESS",
      "severity": "CRITICAL",
      "notes": "Backend team assigned. Investigating connection pool configuration.",
      "createdAt": "2024-05-22T10:11:13.180Z",
      "updatedAt": "2024-05-22T10:11:13.180Z"
    }
  }
}
```

### Delete Bug Report
```bash
DELETE /bug-reports/750e8400-e29b-41d4-a716-446655440222
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200)**:
```json
{
  "status": "success",
  "message": "Bug report deleted successfully."
}
```

---

## 🧪 cURL Testing Commands

### Quick Setup: Register & Login
```bash
# 1. Register
curl -X POST http://localhost:5001/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test QA",
    "email": "qa@test.com",
    "password": "TestPass123"
  }'

# Save the token from response, then login to refresh it
# 2. Login
curl -X POST http://localhost:5001/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "qa@test.com",
    "password": "TestPass123"
  }'
```

### Test Bug Endpoints

**Get All Bugs**:
```bash
TOKEN="your_token_here"
curl -X GET "http://localhost:5001/bugs?page=1&limit=5" \
  -H "Authorization: Bearer $TOKEN"
```

**Create Bug**:
```bash
TOKEN="your_token_here"
curl -X POST http://localhost:5001/bugs \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "UI crashes on large file upload",
    "description": "Application freezes when uploading files larger than 100MB",
    "severity": "HIGH",
    "affectedComponent": "File Upload Module"
  }'
```

**Update Bug**:
```bash
TOKEN="your_token_here"
BUG_ID="550e8400-e29b-41d4-a716-446655440000"
curl -X PUT http://localhost:5001/bugs/$BUG_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "severity": "CRITICAL",
    "description": "Application crashes when uploading files larger than 100MB. Causes data loss."
  }'
```

**Delete Bug**:
```bash
TOKEN="your_token_here"
BUG_ID="550e8400-e29b-41d4-a716-446655440000"
curl -X DELETE http://localhost:5001/bugs/$BUG_ID \
  -H "Authorization: Bearer $TOKEN"
```

**Create Bug Report**:
```bash
TOKEN="your_token_here"
BUG_ID="550e8400-e29b-41d4-a716-446655440000"
curl -X POST http://localhost:5001/bug-reports \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "bugId": "'$BUG_ID'",
    "status": "REPORTED",
    "severity": "HIGH",
    "notes": "Verified on Windows 10 with Chrome. File size: 150MB"
  }'
```

---

## ❌ Error Responses

### Missing Authentication Token
```json
{
  "error": "Unauthorized: No token provided."
}
```

### Invalid Token
```json
{
  "error": "Unauthorized: Invalid token."
}
```

### Bug Not Found
```json
{
  "error": "Bug not found"
}
```

### Forbidden (User Doesn't Own the Bug)
```json
{
  "error": "Forbidden: You can only update bugs you reported"
}
```

### Validation Error
```json
{
  "error": "Severity must be one of: CRITICAL, HIGH, MEDIUM, LOW"
}
```

### Missing Required Field
```json
{
  "error": "Bug title is required"
}
```

---

## 📊 Testing Workflow

### 1. Complete Bug Lifecycle
```
Register User
    ↓
Login (get token)
    ↓
Create Bug (title, description, severity)
    ↓
Create Bug Report (assign status, add notes)
    ↓
Update Bug (update severity/description as testing progresses)
    ↓
Update Bug Report (change status to IN_PROGRESS → RESOLVED → CLOSED)
    ↓
Delete Bug Report (optional cleanup)
    ↓
Delete Bug (only after all reports are managed)
```

### 2. Filter By Severity
```bash
# Get only CRITICAL bugs
curl "http://localhost:5001/bugs?severity=CRITICAL" \
  -H "Authorization: Bearer $TOKEN"

# Get HIGH severity bugs, paginated
curl "http://localhost:5001/bugs?severity=HIGH&page=1&limit=5" \
  -H "Authorization: Bearer $TOKEN"
```

### 3. Pagination Example
```bash
# Get page 2 with 10 items per page
curl "http://localhost:5001/bugs?page=2&limit=10" \
  -H "Authorization: Bearer $TOKEN"
```

---

## ✅ Field Validation Rules

### Bug Creation/Update
- **title**: Required, non-empty string (min 1 character)
- **description**: Optional string
- **severity**: Optional enum (CRITICAL, HIGH, MEDIUM, LOW)
- **affectedComponent**: Optional string

### Bug Report Creation/Update
- **bugId**: Required, valid UUID
- **status**: Optional enum (REPORTED, IN_PROGRESS, RESOLVED, CLOSED)
- **severity**: Optional enum (CRITICAL, HIGH, MEDIUM, LOW)
- **notes**: Optional string

---

**Note**: All timestamps are in ISO 8601 format (UTC). All IDs are UUIDs. All severity/status values are case-insensitive in requests (will be converted to uppercase).
