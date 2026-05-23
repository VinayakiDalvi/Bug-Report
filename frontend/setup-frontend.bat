@echo off
REM BugPilot Frontend Setup Script
REM Run this from the frontend directory: cd c:\Users\Vinayaki\Desktop\BugPilot\frontend && setup-frontend.bat

setlocal enabledelayedexpansion

REM Create directory structure
echo Creating folder structure...
mkdir src\services
mkdir src\utils
mkdir src\context
mkdir src\components\common
mkdir src\components\bugs
mkdir src\components\bugReports
mkdir src\pages

echo Folders created successfully!
echo.
echo Next steps:
echo 1. Run the commands below to copy the files into place:
echo.
echo    Command 1: Create all source files
echo    (Paste the file contents provided in the README into each file)
echo.
echo Files to create:
echo   - src/services/api.js
echo   - src/services/authService.js
echo   - src/services/bugService.js
echo   - src/services/bugReportService.js
echo   - src/utils/constants.js
echo   - src/utils/formatDate.js
echo   - src/context/AuthContext.jsx
echo   - src/components/common/ProtectedRoute.jsx
echo   - src/components/common/Loading.jsx
echo   - src/components/common/Loading.module.css
echo   - src/components/common/ErrorMessage.jsx
echo   - src/components/common/ErrorMessage.module.css
echo   - src/components/common/Badge.jsx
echo   - src/components/common/Badge.module.css
echo   - src/components/common/Navbar.jsx
echo   - src/components/common/Navbar.module.css
echo   - src/components/bugs/BugCard.jsx
echo   - src/components/bugs/BugCard.module.css
echo   - src/components/bugs/BugForm.jsx
echo   - src/components/bugs/BugForm.module.css
echo   - src/components/bugReports/BugReportCard.jsx
echo   - src/components/bugReports/BugReportCard.module.css
echo   - src/pages/LoginPage.jsx
echo   - src/pages/LoginPage.module.css
echo   - src/pages/RegisterPage.jsx
echo   - src/pages/RegisterPage.module.css
echo   - src/pages/DashboardPage.jsx
echo   - src/pages/DashboardPage.module.css
echo   - src/pages/BugDetailPage.jsx
echo   - src/pages/BugDetailPage.module.css
echo   - src/pages/MyReportsPage.jsx
echo   - src/pages/MyReportsPage.module.css
echo   - src/App.jsx (replace existing)
echo   - src/main.jsx (replace existing)
echo   - src/index.css (replace existing)
echo   - vite.config.js (replace existing)
echo.
echo 2. Run: npm run dev
