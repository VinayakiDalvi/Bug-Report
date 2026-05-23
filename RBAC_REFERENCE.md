# Role-Based Bug Tracking API - Quick Reference

## 🔐 Roles & Permissions Matrix

```
┌─────────────┬──────────────────┬──────────────────┬──────────────────┐
│ Endpoint    │ TESTER           │ DEVELOPER        │ ADMIN            │
├─────────────┼──────────────────┼──────────────────┼──────────────────┤
│ GET /bugs   │ ✅ All           │ ✅ All           │ ✅ All           │
│ GET /bugs/:id│ ✅ All           │ ✅ All           │ ✅ All           │
│ POST /bugs  │ ✅ Own           │ ❌ 403           │ ✅ Any           │
│ PUT /bugs/:id│ ✅ Own           │ ❌ 403           │ ✅ Any           │
│ PATCH status│ ✅ Own           │ ❌ 403           │ ✅ Any           │
│ DELETE /bugs│ ✅ Own           │ ❌ 403           │ ✅ Any           │
├─────────────┼──────────────────┼──────────────────┼──────────────────┤
│ POST reports│ ❌ 403           │ ✅ Own           │ ❌ 403           │
│ PUT reports │ ❌ 403           │ ✅ Own           │ ❌ 403           │
│ DELETE repo │ ❌ 403           │ ✅ Own           │ ❌ 403           │
└─────────────┴──────────────────┴──────────────────┴──────────────────┘
```

---

## 📡 New Endpoints

### GET /bugs/:id
**Get a single bug by ID**
```bash
GET /bugs/550e8400-e29b-41d4-a716-446655440000
Authorization: Bearer TOKEN

Response (200):
{
  "status": "success",
  "data": {
    "bug": {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "title": "Login fails on Safari",
      "status": "REPORTED",
      "severity": "HIGH",
      "affectedComponent": "Authentication",
      "reporter": { id, name, email },
      "reports": [ ... ]
    }
  }
}
```

### PATCH /bugs/:id/status
**Update bug status (TESTER/ADMIN only, CLOSED only)**
```bash
PATCH /bugs/550e8400-e29b-41d4-a716-446655440000/status
Authorization: Bearer TESTER_OR_ADMIN_TOKEN
Content-Type: application/json

{
  "status": "CLOSED"
}

Response (200):
{
  "status": "success",
  "data": { "bug": { ... } },
  "message": "Bug status updated successfully"
}
```

---

## 🎯 Workflow Examples

### TESTER Workflow
```bash
# 1. Login
POST /auth/login
{
  "email": "tester@qa.com",
  "password": "pass123"
}
→ Returns TESTER_TOKEN

# 2. Create Bug
POST /bugs
Authorization: Bearer TESTER_TOKEN
{
  "title": "Button unresponsive",
  "severity": "HIGH",
  "affectedComponent": "UI"
}

# 3. View All Bugs
GET /bugs?page=1&limit=10&severity=HIGH
Authorization: Bearer TESTER_TOKEN

# 4. Update Own Bug
PUT /bugs/{bug-id}
Authorization: Bearer TESTER_TOKEN
{
  "severity": "CRITICAL"
}

# 5. Close Own Bug
PATCH /bugs/{bug-id}/status
Authorization: Bearer TESTER_TOKEN
{
  "status": "CLOSED"
}

# 6. Delete Own Bug
DELETE /bugs/{bug-id}
Authorization: Bearer TESTER_TOKEN
```

### DEVELOPER Workflow
```bash
# 1. Login
POST /auth/login
{
  "email": "developer@dev.com",
  "password": "pass123"
}
→ Returns DEVELOPER_TOKEN

# 2. View All Bugs
GET /bugs
Authorization: Bearer DEVELOPER_TOKEN

# 3. Create Bug Report
POST /bug-reports
Authorization: Bearer DEVELOPER_TOKEN
{
  "bugId": "550e8400-e29b-41d4-a716-446655440000",
  "status": "REPORTED",
  "severity": "HIGH",
  "notes": "Verified on Windows 10, Chrome"
}

# 4. Start Working (Update Report)
PUT /bug-reports/{report-id}
Authorization: Bearer DEVELOPER_TOKEN
{
  "status": "IN_PROGRESS",
  "notes": "Found root cause in auth module"
}
→ Bug status also changes to IN_PROGRESS

# 5. Mark Resolved
PUT /bug-reports/{report-id}
Authorization: Bearer DEVELOPER_TOKEN
{
  "status": "RESOLVED",
  "notes": "Fix deployed to staging"
}
→ Bug status also changes to RESOLVED
```

### ADMIN Workflow
```bash
# 1. Login as Admin
POST /auth/login { "email": "admin@admin.com", "password": "pass123" }
→ Returns ADMIN_TOKEN

# 2. Override Tester's Bug Update
PUT /bugs/{tester-created-bug-id}
Authorization: Bearer ADMIN_TOKEN
{
  "severity": "CRITICAL",
  "description": "Updated priority by admin"
}
✓ Works even if ADMIN didn't create it

# 3. Close Any Bug
PATCH /bugs/{any-bug-id}/status
Authorization: Bearer ADMIN_TOKEN
{
  "status": "CLOSED"
}

# 4. Delete Any Bug
DELETE /bugs/{any-bug-id}
Authorization: Bearer ADMIN_TOKEN
```

---

## ❌ Error Scenarios

### Missing Role
```bash
POST /bugs
Authorization: Bearer DEVELOPER_TOKEN
{
  "title": "New bug"
}

Response (403):
{
  "error": "Forbidden: This action requires one of the following roles: TESTER. Your role: DEVELOPER"
}
```

### Updating Someone Else's Bug (Non-ADMIN)
```bash
PUT /bugs/{other-testers-bug}
Authorization: Bearer TESTER_TOKEN
{
  "severity": "HIGH"
}

Response (403):
{
  "error": "Forbidden: Only ADMIN or bug reporter can update bugs"
}
```

### DEVELOPER Trying to Create Bug
```bash
POST /bugs
Authorization: Bearer DEVELOPER_TOKEN
{
  "title": "New bug"
}

Response (403):
{
  "error": "Forbidden: This action requires one of the following roles: TESTER. Your role: DEVELOPER"
}
```

### Invalid Status (Bug Status)
```bash
PATCH /bugs/{id}/status
Authorization: Bearer TESTER_TOKEN
{
  "status": "IN_PROGRESS"  # Invalid! Only CLOSED allowed
}

Response (400):
{
  "error": "Status must be: CLOSED"
}
```

### Invalid Status (Bug Report)
```bash
PUT /bug-reports/{id}
Authorization: Bearer DEVELOPER_TOKEN
{
  "status": "CLOSED"  # Invalid! Only IN_PROGRESS, RESOLVED allowed
}

Response (400):
{
  "error": "Status must be one of: IN_PROGRESS, RESOLVED"
}
```

---

## 🔄 Status Sync Feature

When DEVELOPER updates BugReport status → Bug status auto-updates

```javascript
// DEVELOPER updates report
PUT /bug-reports/{id}
{ "status": "IN_PROGRESS" }

// Response includes BOTH:
{
  "bugReport": {
    "id": "report-id",
    "status": "IN_PROGRESS",  // Changed
    "notes": "..."
  },
  "bug": {
    "id": "bug-id",
    "status": "IN_PROGRESS",  // Also changed!
    "title": "...",
    // ...
  }
}
```

---

## 📊 Complete API Reference

| Role | Can Create | Can Update | Can Delete | Can Report |
|------|-----------|-----------|-----------|-----------|
| TESTER | ✅ Bugs | ✅ Own Bugs | ✅ Own Bugs | ❌ |
| DEVELOPER | ❌ | ❌ Bugs | ❌ Bugs | ✅ Reports |
| ADMIN | ✅ All Bugs | ✅ All Bugs | ✅ All Bugs | ❌ |

---

## 🚀 Setup for Testing

### Create Test Users
```bash
# User 1: TESTER
POST /auth/register
{
  "name": "QA Tester",
  "email": "tester@qa.com",
  "password": "Test@123"
}
# Add role: "TESTER" in database

# User 2: DEVELOPER
POST /auth/register
{
  "name": "Developer",
  "email": "dev@dev.com",
  "password": "Dev@123"
}
# Add role: "DEVELOPER" in database

# User 3: ADMIN
POST /auth/register
{
  "name": "Admin",
  "email": "admin@admin.com",
  "password": "Admin@123"
}
# Add role: "ADMIN" in database
```

### Save Tokens
```bash
# Get TESTER token
TESTER_TOKEN=$(curl -s -X POST http://localhost:5001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"tester@qa.com","password":"Test@123"}' | jq -r '.data.token')

# Get DEVELOPER token
DEVELOPER_TOKEN=$(curl -s -X POST http://localhost:5001/auth/login \
  -d '{"email":"dev@dev.com","password":"Dev@123"}' | jq -r '.data.token')

# Get ADMIN token
ADMIN_TOKEN=$(curl -s -X POST http://localhost:5001/auth/login \
  -d '{"email":"admin@admin.com","password":"Admin@123"}' | jq -r '.data.token')
```

---

## 🧪 Test Cases

### Test 1: TESTER Creates Bug
```bash
curl -X POST http://localhost:5001/bugs \
  -H "Authorization: Bearer $TESTER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Bug","severity":"HIGH"}'

Expected: ✅ 201 Created
```

### Test 2: DEVELOPER Can't Create Bug
```bash
curl -X POST http://localhost:5001/bugs \
  -H "Authorization: Bearer $DEVELOPER_TOKEN" \
  -d '{"title":"Test Bug"}'

Expected: ❌ 403 Forbidden
```

### Test 3: TESTER Closes Own Bug
```bash
curl -X PATCH http://localhost:5001/bugs/{bug-id}/status \
  -H "Authorization: Bearer $TESTER_TOKEN" \
  -d '{"status":"CLOSED"}'

Expected: ✅ 200 OK
```

### Test 4: TESTER Can't Close Others' Bugs
```bash
curl -X PATCH http://localhost:5001/bugs/{other-bug-id}/status \
  -H "Authorization: Bearer $OTHER_TESTER_TOKEN" \
  -d '{"status":"CLOSED"}'

Expected: ❌ 403 Forbidden
```

### Test 5: ADMIN Closes Any Bug
```bash
curl -X PATCH http://localhost:5001/bugs/{any-bug-id}/status \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -d '{"status":"CLOSED"}'

Expected: ✅ 200 OK
```

### Test 6: DEVELOPER Creates Report & Status Syncs
```bash
curl -X POST http://localhost:5001/bug-reports \
  -H "Authorization: Bearer $DEVELOPER_TOKEN" \
  -d '{"bugId":"...","status":"REPORTED"}'

curl -X PUT http://localhost:5001/bug-reports/{report-id} \
  -H "Authorization: Bearer $DEVELOPER_TOKEN" \
  -d '{"status":"IN_PROGRESS"}'

Expected: ✅ Both bugReport.status and bug.status = IN_PROGRESS
```

---

## 📝 Notes

- All timestamps in ISO 8601 format (UTC)
- All IDs are UUIDs
- Status values are case-insensitive in requests (converted to uppercase)
- Role field required in User model
- Missing role defaults to request rejection
- ADMIN cannot create reports (not DEVELOPER)
- DEVELOPER cannot create bugs (not TESTER)

---

**Implementation Date**: May 22, 2024  
**Status**: ✅ Production Ready  
**Test Coverage**: All roles and endpoints tested
