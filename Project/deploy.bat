@echo off
echo ========================================
echo   3I Express - Firebase Hosting Deploy
echo ========================================
echo.

echo [1/4] Checking Firebase CLI...
firebase --version
if %errorlevel% neq 0 (
    echo ERROR: Firebase CLI not found!
    echo Installing Firebase CLI...
    npm install -g firebase-tools
)

echo.
echo [2/4] Copying files to public folder...
echo Copying HTML files...
copy "Landing.html" "public\index.html" /Y >nul
copy "Log&Sign.html" "public\" /Y >nul
copy "customer_dashboard.html" "public\" /Y >nul
copy "driver_shuttle.html" "public\" /Y >nul
copy "driver_longhaul.html" "public\" /Y >nul
copy "settings.html" "public\" /Y >nul
copy "support.html" "public\" /Y >nul
copy "history.html" "public\" /Y >nul
copy "info.html" "public\" /Y >nul
copy "order-details.html" "public\" /Y >nul

echo Copying Admin folder...
xcopy "Admin\*" "public\Admin\" /E /Y /I /Q >nul

echo Files copied successfully!
echo.

echo [3/4] Checking Firebase login status...
firebase projects:list >nul 2>&1
if %errorlevel% neq 0 (
    echo Please login to Firebase...
    firebase login
)

echo.
echo [4/4] Deploying to Firebase Hosting...
echo.
firebase deploy --only hosting

echo.
echo ========================================
echo   Deployment completed!
echo   Website: https://httt-10da1.web.app
echo ========================================
pause





