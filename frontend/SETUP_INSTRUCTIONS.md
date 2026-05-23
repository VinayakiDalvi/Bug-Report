# BugPilot Frontend - Manual Setup Instructions

## Quick Setup

Since the automated folder creation isn't working, follow these manual steps:

### Step 1: Create Folder Structure

Run this in your terminal from `c:\Users\Vinayaki\Desktop\BugPilot\frontend`:

```cmd
mkdir src\services
mkdir src\utils  
mkdir src\context
mkdir src\components\common
mkdir src\components\bugs
mkdir src\components\bugReports
mkdir src\pages
```

### Step 2: Update Configuration Files

**1. Update `vite.config.js`** - Replace entire contents with:

```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/auth': 'http://localhost:5001',
      '/bugs': 'http://localhost:5001',
      '/bug-reports': 'http://localhost:5001',
    }
  }
})
```

**2. Update `src/index.css`** - Replace entire contents with:

```css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  background-color: #f9fafb;
  color: #111827;
}
```

**3. Update `src/main.jsx`** - Replace entire contents with:

```javascript
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

**4. Update `src/App.jsx`** - Replace entire contents with:

```javascript
import { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { AuthContext } from './context/AuthContext.jsx';
import ProtectedRoute from './components/common/ProtectedRoute.jsx';
import { ROLES } from './utils/constants.js';

import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import BugDetailPage from './pages/BugDetailPage.jsx';
import MyReportsPage from './pages/MyReportsPage.jsx';

function AppContent() {
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/bugs/:id"
        element={
          <ProtectedRoute>
            <BugDetailPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/my-reports"
        element={
          <ProtectedRoute requiredRole={ROLES.DEVELOPER}>
            <MyReportsPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}
```

### Step 3: Create Source Files

Create each file in the paths below with the provided contents:

#### Services (src/services/)

**File: `src/services/api.js`**
```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5001',
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('bugpilot_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('bugpilot_token');
      localStorage.removeItem('bugpilot_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
```

**File: `src/services/authService.js`**
```javascript
import api from './api.js';

export const login = (email, password) =>
  api.post('/auth/login', { email, password });

export const register = (name, email, password, role) =>
  api.post('/auth/register', { name, email, password, role });

export const logout = () =>
  api.get('/auth/logout');

export default {
  login,
  register,
  logout,
};
```

**File: `src/services/bugService.js`**
```javascript
import api from './api.js';

export const getAllBugs = ({ page = 1, limit = 10, severity = '' }) => {
  const params = { page, limit };
  if (severity) params.severity = severity;
  return api.get('/bugs', { params });
};

export const getBugById = (id) =>
  api.get(`/bugs/${id}`);

export const createBug = ({ title, description, severity, affectedComponent }) =>
  api.post('/bugs', { title, description, severity, affectedComponent });

export const updateBug = (id, { title, description, severity, affectedComponent }) =>
  api.put(`/bugs/${id}`, { title, description, severity, affectedComponent });

export const updateBugStatus = (id, status) =>
  api.patch(`/bugs/${id}/status`, { status });

export const deleteBug = (id) =>
  api.delete(`/bugs/${id}`);

export default {
  getAllBugs,
  getBugById,
  createBug,
  updateBug,
  updateBugStatus,
  deleteBug,
};
```

**File: `src/services/bugReportService.js`**
```javascript
import api from './api.js';

export const addToMyReport = ({ bugId, notes = '', severity = '' }) => {
  const body = { bugId };
  if (notes) body.notes = notes;
  if (severity) body.severity = severity;
  return api.post('/bug-reports', body);
};

export const updateMyReport = (id, { notes, status }) =>
  api.put(`/bug-reports/${id}`, { notes, status });

export const removeFromMyReport = (id) =>
  api.delete(`/bug-reports/${id}`);

export default {
  addToMyReport,
  updateMyReport,
  removeFromMyReport,
};
```

#### Utils (src/utils/)

**File: `src/utils/constants.js`**
```javascript
export const ROLES = {
  ADMIN: 'ADMIN',
  TESTER: 'TESTER',
  DEVELOPER: 'DEVELOPER',
};

export const SEVERITY_LEVELS = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];
export const BUG_STATUSES = ['REPORTED', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'];
export const REPORT_STATUSES = ['IN_PROGRESS', 'RESOLVED'];

export const SEVERITY_COLORS = {
  CRITICAL: '#dc2626',
  HIGH: '#ea580c',
  MEDIUM: '#ca8a04',
  LOW: '#16a34a',
};

export const STATUS_COLORS = {
  REPORTED: '#6b7280',
  IN_PROGRESS: '#2563eb',
  RESOLVED: '#16a34a',
  CLOSED: '#111827',
};
```

**File: `src/utils/formatDate.js`**
```javascript
export default function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}
```

#### Context (src/context/)

**File: `src/context/AuthContext.jsx`**
```javascript
import { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import * as authService from '../services/authService.js';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('bugpilot_token');
    const userJson = localStorage.getItem('bugpilot_user');
    if (token && userJson) {
      try {
        setUser(JSON.parse(userJson));
      } catch (e) {
        console.error('Failed to parse stored user:', e);
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await authService.login(email, password);
    const { user: userData, token } = response.data.data;
    localStorage.setItem('bugpilot_token', token);
    localStorage.setItem('bugpilot_user', JSON.stringify(userData));
    setUser(userData);
    navigate('/dashboard');
  };

  const logout = async () => {
    await authService.logout();
    localStorage.removeItem('bugpilot_token');
    localStorage.removeItem('bugpilot_user');
    setUser(null);
    navigate('/login');
  };

  const register = async (name, email, password, role) => {
    await authService.register(name, email, password, role);
    navigate('/login');
  };

  const isAuthenticated = !!user && !!localStorage.getItem('bugpilot_token');

  return (
    <AuthContext.Provider
      value={{ user, login, logout, register, isAuthenticated, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
}
```

---

## Remaining Files

Due to length, the remaining component and page files are provided in separate sections. Copy each file with its full content into the corresponding path.

**Total files to create: 32 files (see file listing above)**

Once all files are in place, run:
```bash
npm run dev
```

The frontend will start on http://localhost:5173 and proxy API calls to http://localhost:5001.
