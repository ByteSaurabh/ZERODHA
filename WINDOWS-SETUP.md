# 🪟 Windows Setup Guide - Stock Mirror React Native

## Prerequisites Installation (Windows)

### 1. Install Node.js (Already Installed ✅)
Your Node.js version: v20.14.0

### 2. Install Java Development Kit (JDK)

1. Download JDK 17 from: https://www.oracle.com/java/technologies/downloads/#java17
2. Install and note the installation path (e.g., `C:\Program Files\Java\jdk-17`)
3. Set environment variables:
   - Right-click "This PC" → Properties → Advanced System Settings
   - Environment Variables → System Variables
   - New variable:
     - Name: `JAVA_HOME`
     - Value: `C:\Program Files\Java\jdk-17` (your JDK path)
   - Edit `Path` variable, add: `%JAVA_HOME%\bin`

### 3. Install Android Studio

1. Download from: https://developer.android.com/studio
2. Install with default settings
3. Open Android Studio
4. Go to: More Actions → SDK Manager
5. Install:
   - Android SDK Platform 35
   - Android SDK Build-Tools 35.0.0
   - Android Emulator
   - Android SDK Platform-Tools

### 4. Set Android Environment Variables

1. Open Environment Variables (as above)
2. Add new System Variables:
   - Name: `ANDROID_HOME`
     Value: `C:\Users\YOUR_USERNAME\AppData\Local\Android\Sdk`
   - Edit `Path`, add:
     - `%ANDROID_HOME%\platform-tools`
     - `%ANDROID_HOME%\emulator`
     - `%ANDROID_HOME%\tools`
     - `%ANDROID_HOME%\tools\bin`

### 5. Create Android Virtual Device (AVD)

1. Open Android Studio
2. Tools → Device Manager
3. Create Device → Choose a device (e.g., Pixel 5)
4. Select system image (e.g., Android 14)
5. Finish and start the emulator

## 🚀 Running Your App

### Option 1: Using the Batch File (Easiest)

Just double-click: `setup-rn.bat`

Then run:
```bash
npm start
```

In a new terminal:
```bash
npm run android
```

### Option 2: Manual Setup

Open Command Prompt or PowerShell in the project directory:

```bash
# Start Metro bundler
npm start
```

Open a NEW Command Prompt/PowerShell window:

```bash
# Run on Android
npm run android
```

## 📱 Launching on Android Emulator

### Method 1: Auto-launch
```bash
npm run android
```
(This will automatically start the emulator and install the app)

### Method 2: Manual launch
1. Start your Android emulator from Android Studio
2. Wait for it to fully boot
3. Run: `npm run android`

## 🔧 Troubleshooting (Windows-specific)

### Issue: "JAVA_HOME is not set"

**Solution:**
```bash
# Check if JAVA_HOME is set
echo %JAVA_HOME%

# If empty, set it:
setx JAVA_HOME "C:\Program Files\Java\jdk-17" /M
```

Restart your terminal after setting.

### Issue: "SDK location not found"

**Solution:**
Create file: `android\local.properties`
```
sdk.dir=C:\\Users\\YOUR_USERNAME\\AppData\\Local\\Android\\Sdk
```
(Replace YOUR_USERNAME with your actual username)

### Issue: "adb: command not found"

**Solution:**
```bash
# Add to Path (run as Administrator):
setx PATH "%PATH%;%ANDROID_HOME%\platform-tools" /M
```

Restart terminal.

### Issue: Metro bundler port already in use

**Solution:**
```bash
# Kill the process on port 8081
npx react-native start --port 8082
```

Or in new terminal:
```bash
npm run android -- --port 8082
```

### Issue: Gradle build fails

**Solution:**
```bash
cd android
gradlew.bat clean
cd ..
npm run android
```

### Issue: "Unable to load script"

**Solution:**
1. Make sure Metro bundler is running (`npm start`)
2. Shake device/emulator → Reload
3. Or run:
```bash
npm start -- --reset-cache
```

## 📋 Quick Command Reference

```bash
# Clean install
rmdir /s /q node_modules
del package-lock.json
npm install

# Start Metro bundler
npm start

# Run on Android (new terminal)
npm run android

# Clean Android build
cd android
gradlew.bat clean
cd ..

# Reset Metro cache
npm start -- --reset-cache

# List connected devices
adb devices

# Reverse port (if needed)
adb reverse tcp:8081 tcp:8081
```

## ✅ Verification Steps

1. **Check Node.js:**
```bash
node --version
# Should show: v20.14.0 or higher
```

2. **Check npm:**
```bash
npm --version
# Should show: 10.8.2 or higher
```

3. **Check Java:**
```bash
java -version
# Should show: Java 17 or higher
```

4. **Check Android SDK:**
```bash
adb version
# Should show adb version
```

5. **Check environment:**
```bash
echo %JAVA_HOME%
echo %ANDROID_HOME%
```

## 🎯 Step-by-Step First Run

1. **Open Command Prompt** in project folder:
   ```bash
   cd C:\Users\saura\Downloads\stock-mirror-react-main\stock-mirror-react-main
   ```

2. **Verify installation:**
   ```bash
   npm list react-native
   ```
   Should show: react-native@0.76.5

3. **Start Metro:**
   ```bash
   npm start
   ```
   Wait for: "Welcome to Metro!"

4. **Open NEW Command Prompt** in same folder:
   ```bash
   cd C:\Users\saura\Downloads\stock-mirror-react-main\stock-mirror-react-main
   npm run android
   ```

5. **Wait for build** (first time takes 5-10 minutes)

6. **App launches** on emulator automatically!

## 🎨 What You Should See

1. **Bottom Navigation** with 5 tabs:
   - Watchlist
   - Orders
   - Portfolio
   - Bids
   - ZCE799

2. **Watchlist Screen** shows:
   - Index ticker at top (NIFTY, SENSEX)
   - 7 watchlist tabs
   - Search bar
   - List of stocks with prices

3. **Other Screens** show empty states (ready for data)

## 📞 Getting Help

If you encounter issues:

1. **Check doctor:**
   ```bash
   npx react-native doctor
   ```

2. **Check logs:**
   - Metro: Check the terminal running `npm start`
   - Android: `adb logcat`

3. **Common fixes:**
   ```bash
   # Clean everything
   rmdir /s /q node_modules android\build android\app\build
   npm install
   cd android && gradlew.bat clean && cd ..
   npm start -- --reset-cache
   ```

## 🎉 Success!

Your Stock Mirror app is now running on Android! 

The UI is identical to the web version, just optimized for mobile! 🚀
