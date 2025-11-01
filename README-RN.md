# Stock Mirror - React Native App

This is a React Native version of the Stock Mirror app with the same UI as the original React web application.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (>= 18)
- **npm** or **yarn**
- **Java Development Kit (JDK)** 17 or higher
- **Android Studio** (for Android development)
- **Xcode** (for iOS development, macOS only)
- **CocoaPods** (for iOS, macOS only)

## Installation

### Step 1: Install Dependencies

```bash
# Delete old node_modules and package-lock.json if they exist
rm -rf node_modules package-lock.json

# Install dependencies
npm install
```

### Step 2: Link React Native Vector Icons (for Android)

The icons are already configured, but you may need to link them:

```bash
npx react-native link react-native-vector-icons
```

### Step 3: Install iOS Dependencies (macOS only)

```bash
cd ios
pod install
cd ..
```

## Running the App

### Android

1. **Start Metro Bundler:**
   ```bash
   npm start
   ```

2. **Run on Android:**
   ```bash
   npm run android
   ```
   
   Or use React Native CLI directly:
   ```bash
   npx react-native run-android
   ```

### iOS (macOS only)

1. **Start Metro Bundler:**
   ```bash
   npm start
   ```

2. **Run on iOS:**
   ```bash
   npm run ios
   ```
   
   Or use React Native CLI directly:
   ```bash
   npx react-native run-ios
   ```

## Troubleshooting

### Android Issues

1. **Gradle Build Errors:**
   - Make sure you have JDK 17 installed
   - Set JAVA_HOME environment variable
   - Clean gradle cache: `cd android && ./gradlew clean`

2. **Metro Bundler Cache Issues:**
   ```bash
   npm start -- --reset-cache
   ```

3. **Port Already in Use:**
   ```bash
   npx react-native start --port 8082
   ```

### iOS Issues

1. **CocoaPods Installation Failed:**
   ```bash
   cd ios
   pod deintegrate
   pod install
   cd ..
   ```

2. **Xcode Build Errors:**
   - Clean build folder in Xcode: Product > Clean Build Folder
   - Delete derived data

## Project Structure

```
.
├── android/                 # Android native code
├── ios/                     # iOS native code
├── src/
│   ├── components/          # Reusable components
│   │   ├── StockItem-RN.tsx
│   │   └── IndexTicker-RN.tsx
│   └── screens/            # Screen components
│       ├── WatchlistScreen.tsx
│       ├── OrdersScreen.tsx
│       ├── PortfolioScreen.tsx
│       ├── BidsScreen.tsx
│       └── ZCE799Screen.tsx
├── App-RN.tsx              # Main app component
├── index.js                # Entry point
├── package.json
└── README-RN.md            # This file
```

## Features

- ✅ Bottom tab navigation
- ✅ Watchlist with multiple tabs
- ✅ Stock items with price and change display
- ✅ Index ticker (NIFTY, SENSEX, etc.)
- ✅ Search functionality UI
- ✅ Orders screen
- ✅ Portfolio screen
- ✅ Bids screen
- ✅ Profile section

## Technologies Used

- **React Native 0.76.5**
- **React Navigation** for navigation
- **React Native Vector Icons** for icons
- **TypeScript** for type safety

## Available Scripts

- `npm start` - Start Metro bundler
- `npm run android` - Run on Android
- `npm run ios` - Run on iOS
- `npm run lint` - Run ESLint
- `npm test` - Run tests

## Building for Production

### Android

```bash
cd android
./gradlew assembleRelease
```

The APK will be at: `android/app/build/outputs/apk/release/app-release.apk`

### iOS

1. Open `ios/StockMirrorRN.xcworkspace` in Xcode
2. Select "Product" > "Archive"
3. Follow the App Store distribution process

## Contributing

Feel free to submit issues and pull requests.

## License

This project is for educational purposes.
