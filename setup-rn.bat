@echo off
echo Setting up Stock Mirror React Native Project...

REM Step 1: Clean old dependencies
echo Cleaning old dependencies...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del /f package-lock.json
if exist yarn.lock del /f yarn.lock

REM Step 2: Install dependencies
echo Installing dependencies...
call npm install

REM Step 3: Link vector icons
echo Linking React Native Vector Icons...
call npx react-native link react-native-vector-icons

REM Step 4: Copy TypeScript config
echo Setting up TypeScript...
copy /y tsconfig-rn.json tsconfig.json

echo.
echo Setup complete!
echo.
echo To run the app:
echo   Android: npm run android
echo.
echo To start Metro bundler:
echo   npm start
echo.
pause
