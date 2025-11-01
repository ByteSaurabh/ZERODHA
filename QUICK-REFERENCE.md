# ⚡ QUICK REFERENCE - Stock Mirror RN

## 🚀 Run Commands (Most Used)

```bash
# Start Metro Bundler
npm start

# Run on Android (new terminal)
npm run android

# Run on iOS (macOS only)
npm run ios

# Clean cache and restart
npm start -- --reset-cache
```

## 🔧 Environment Variables Required

```bash
JAVA_HOME=C:\Program Files\Java\jdk-17
ANDROID_HOME=C:\Users\YOUR_USERNAME\AppData\Local\Android\Sdk
```

## 📁 Important Files

| File | Purpose |
|------|---------|
| `App-RN.tsx` | Main app entry |
| `index.js` | App registration |
| `package.json` | Dependencies |
| `src/screens/` | All app screens |
| `src/components/` | Reusable components |

## 🎨 Color Codes

| Color | Code | Usage |
|-------|------|-------|
| Blue | `#3b82f6` | Active, Primary |
| Green | `#10b981` | Positive, Gains |
| Red | `#ef4444` | Negative, Losses |
| Gray | `#6b7280` | Secondary text |
| White | `#ffffff` | Background |

## 📱 Screens Navigation

```
Watchlist → Orders → Portfolio → Bids → ZCE799
```

## 🔍 Troubleshooting Quick Fixes

| Issue | Fix |
|-------|-----|
| Build error | `cd android && gradlew clean` |
| Metro error | `npm start -- --reset-cache` |
| Port busy | `npx react-native start --port 8082` |
| Missing deps | `npm install` |
| Can't find adb | Check ANDROID_HOME in PATH |

## ✅ Verify Installation

```bash
node --version    # Should show v20.x.x
java -version     # Should show 17.x.x
adb version       # Should show Android Debug Bridge
```

## 📚 Documentation Files

1. **GETTING-STARTED.md** - Quick start
2. **WINDOWS-SETUP.md** - Detailed Windows guide
3. **README-RN.md** - Full documentation
4. **PROJECT-COMPLETE.md** - What's done
5. **CONVERSION-SUMMARY.md** - Technical details
6. **SETUP-CHECKLIST.md** - Step-by-step checklist
7. **UI-PREVIEW.md** - Visual guide
8. **QUICK-REFERENCE.md** - This file

## 🎯 First Time Setup Steps

1. Install Java JDK 17
2. Install Android Studio
3. Set environment variables
4. Create Android Emulator
5. Run: `npm start`
6. Run: `npm run android` (new terminal)

## ⚡ Common Commands

```bash
# List devices
adb devices

# Reload app
Press 'r' in Metro terminal

# Open dev menu
Press 'd' in Metro terminal
Shake device/emulator
Ctrl+M (Android emulator)

# Clear all
rm -rf node_modules
npm install
npm start -- --reset-cache

# Check environment
npx react-native doctor
```

## 📊 Project Stats

- **Platforms**: Android + iOS
- **Screens**: 5 (Watchlist, Orders, Portfolio, Bids, ZCE799)
- **Components**: 10+
- **Dependencies**: 832 packages
- **Languages**: TypeScript + JavaScript

## 🎨 UI Components

- Bottom Tab Navigation
- Horizontal Scrollable Tabs
- Vertical Scrollable Lists
- Search Input
- Stock Items with colors
- Index Ticker
- Empty States

## 🔄 Development Workflow

1. Make changes to code
2. Metro auto-reloads
3. Test on emulator
4. If issues, check Metro logs
5. Repeat

## 📱 Device Shortcuts

### Android Emulator:
- **Reload**: Press 'r' in Metro
- **Dev Menu**: Ctrl+M or Press 'd' in Metro

### iOS Simulator:
- **Reload**: Cmd+R
- **Dev Menu**: Cmd+D

## 🎁 What's Included

✅ Complete React Native setup
✅ All screens converted
✅ Navigation configured
✅ Icons integrated
✅ Styling preserved
✅ TypeScript configured
✅ Android project ready
✅ iOS project ready
✅ 8 documentation files

## ⚠️ Common Mistakes to Avoid

❌ Running android without starting Metro first
❌ Not setting environment variables
❌ Using wrong Java version (need 17+)
❌ Not creating Android emulator
❌ Running on occupied port

## ✅ Best Practices

✓ Always start Metro first
✓ Use separate terminals for Metro and run commands
✓ Check Metro logs for errors
✓ Clean cache if weird errors occur
✓ Keep Android Studio updated

## 🎯 Quick Health Check

```bash
# Run this command:
npx react-native doctor

# Should show all green checkmarks for:
✓ Node.js
✓ npm
✓ JDK
✓ Android Studio
✓ Android SDK
✓ ANDROID_HOME
```

## 📞 Getting Help

1. Read documentation files
2. Run `npx react-native doctor`
3. Check Metro bundler logs
4. Check Android Logcat: `adb logcat`
5. Clean and rebuild

## 🚀 Ready to Run?

```bash
# Terminal 1:
cd C:\Users\saura\Downloads\stock-mirror-react-main\stock-mirror-react-main
npm start

# Terminal 2:
cd C:\Users\saura\Downloads\stock-mirror-react-main\stock-mirror-react-main
npm run android
```

## 🎉 Success!

When you see the app on your emulator with:
- Bottom navigation
- Stock list
- Green/Red colors
- Index ticker

**YOU'RE DONE! 🎊**

---

**Keep this file handy for quick reference!** 📌
