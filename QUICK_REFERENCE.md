# Bug Tracking System - Quick Reference Card

## 🔗 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | ❌ | Register new user |
| POST | `/auth/login` | ❌ | User login, get JWT token |
| GET | `/auth/logout` | ✅ | Logout user |
| **GET** | **`/bugs`** | ✅ | List all bugs (paginated) |
| **POST** | **`/bugs`** | ✅ | Create new bug |
| **PUT** | **`/bugs/:id`** | ✅ | Update bug (owner only) |
| **DELETE** | **`/bugs/:id`** | ✅ | Delete bug (owner only) |
| POST | `/bug-reports` | ✅ | Create bug report |
| PUT | `/bug-reports/:id` | ✅ | Update bug report |
| DELETE | `/bug-reports/:id` | ✅ | Delete bug report |

---

## 📝 Request Examples

### Create Bug
```bash
POST /bugs
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "title": "Login button not responding",
  "severity": "HIGH",
  "affectedComponent": "Auth Module",
  "description": "Optional: detailed description"
}
```

### Get All Bugs
```bash
GET /bugs?page=1&limit=10&severity=HIGH
Authorization: Bearer TOKEN
```

### Update Bug
```bash
PUT /bugs/BUG_ID
Authorization: Bearer TOKEN
Content-Type: application/json

{
  "severity": "CRITICAL",
  "description": "Updated description"
}
```

### Delete Bug
```bash
DELETE /bugs/BUG_ID
Authorization: Bearer TOKEN
```

---

## 🔐 Getting Started

### 1️⃣ Register
```bash
curl -X POST http://localhost:5001/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Your Name","email":"you@example.com","password":"Pass123"}'
```

### 2️⃣ Login (Get Token)
```bash
curl -X POST http://localhost:5001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"you@example.com","password":"Pass123"}'
```
✨ **Save the `token` from response!**

### 3️⃣ Use Token in Requests
```bash
TOKEN="your_token_here"
curl -X POST http://localhost:5001/bugs \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"My Bug","severity":"HIGH"}'
```

---

## 🎯 Common Queries

### Get High Priority Bugs
```bash
GET /bugs?severity=HIGH&limit=5
```

### Get All Critical Bugs
```bash
GET /bugs?severity=CRITICAL
```

### Pagination - Page 2
```bash
GET /bugs?page=2&limit=10
```

### Create Critical Bug
```bash
POST /bugs
{
  "title":"Security vulnerability",
  "severity":"CRITICAL",
  "affectedComponent":"Database Layer"
}
```

---

## ✅ Severity Levels

| Level | Color | Usage |
|-------|-------|-------|
| CRITICAL | 🔴 | System breaking, security issues |
| HIGH | 🟠 | Major functionality loss |
| MEDIUM | 🟡 | Minor issues with workarounds |
| LOW | 🟢 | Cosmetic, documentation issues |

---

## 📊 Bug Status Lifecycle

```
REPORTED → IN_PROGRESS → RESOLVED → CLOSED
```

| Status | Meaning |
|--------|---------|
| REPORTED | Bug initially discovered |
| IN_PROGRESS | Being actively worked on |
| RESOLVED | Fix implemented, awaiting verification |
| CLOSED | Issue resolved/won't fix |

---

## ❌ Common Errors

| Status | Error | Solution |
|--------|-------|----------|
| 401 | "Unauthorized: No token provided" | Add `Authorization: Bearer TOKEN` header |
| 401 | "Unauthorized: Invalid token" | Token may be expired, login again |
| 403 | "Forbidden: You can only update bugs you reported" | You're trying to update someone else's bug |
| 404 | "Bug not found" | Bug ID doesn't exist, verify the ID |
| 400 | "Severity must be one of: ..." | Check severity is valid enum value |

---

## 🔑 Key Features

✅ **Authentication** - JWT tokens  
✅ **Authorization** - User ownership checks  
✅ **Pagination** - Handle large datasets  
✅ **Filtering** - By severity level  
✅ **Validation** - Input schema validation  
✅ **Error Handling** - Clear error messages  
✅ **Relationships** - Bugs linked to users & reports  

---

## 📁 Project Structure

```
src/
├── controllers/
│   ├── authController.js       # Login/register
│   ├── bugController.js        # Bug CRUD (NEW)
│   └── bugReportController.js  # Bug report CRUD
├── routes/
│   ├── authRoutes.js           # Auth endpoints
│   ├── bugRoutes.js            # Bug endpoints (UPDATED)
│   └── bugReportRoutes.js      # Report endpoints
├── validators/
│   ├── authValidators.js       # Auth validation
│   ├── bugValidators.js        # Bug validation (NEW)
│   └── bugReportValidator.js   # Report validation
└── middleware/
    ├── authMiddleware.js       # JWT verification
    └── validateRequest.js      # Schema validation
```

---

## 🚀 Start Server

```bash
npm run dev
```

Server runs on: **http://localhost:5001**

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| `README.md` | Project overview |
| `API_EXAMPLES.md` | Detailed API examples |
| `QUICK_REFERENCE.md` | This file |
| `IMPLEMENTATION_SUMMARY.md` | Implementation details |

---

## 💡 Pro Tips

1. **Save token for testing**: Use `echo TOKEN="..." > token.txt`
2. **Use environment variables**: `export TOKEN="your_token"`
3. **Test with Postman**: Import request examples
4. **Check pagination**: Always include `limit` in list queries
5. **Filter by severity**: Helps prioritize bugs
6. **Own your bugs**: Only reporter can update/delete

---

## 🧪 Complete Workflow Example

```bash
# 1. Register
REG_RESPONSE=$(curl -s -X POST http://localhost:5001/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"QA Tester","email":"qa@test.com","password":"Test123"}')

# 2. Login
LOGIN_RESPONSE=$(curl -s -X POST http://localhost:5001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"qa@test.com","password":"Test123"}')

TOKEN=$(echo $LOGIN_RESPONSE | grep -o '"token":"[^"]*' | cut -d'"' -f4)

# 3. Create Bug
curl -X POST http://localhost:5001/bugs \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Bug","severity":"HIGH"}'

# 4. Get Bugs
curl -X GET "http://localhost:5001/bugs?severity=HIGH" \
  -H "Authorization: Bearer $TOKEN"
```

---

## 🎓 Learning Path

1. **Start**: Understand endpoints → API_EXAMPLES.md
2. **Basic**: Register, login, create bug
3. **Intermediate**: Filtering, pagination
4. **Advanced**: Relationships, cascading deletes
5. **Expert**: Error handling, edge cases

---

**Last Updated**: May 22, 2024  
**Status**: ✅ Production Ready
