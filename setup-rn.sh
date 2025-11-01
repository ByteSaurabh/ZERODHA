#!/bin/bash

echo "🚀 Setting up Stock Mirror React Native Project..."

# Step 1: Clean old dependencies
echo "📦 Cleaning old dependencies..."
rm -rf node_modules package-lock.json yarn.lock

# Step 2: Install dependencies
echo "📥 Installing dependencies..."
npm install

# Step 3: Link vector icons
echo "🔗 Linking React Native Vector Icons..."
npx react-native link react-native-vector-icons

# Step 4: iOS setup (if on macOS)
if [[ "$OSTYPE" == "darwin"* ]]; then
    echo "🍎 Setting up iOS dependencies..."
    cd ios
    pod install
    cd ..
fi

# Step 5: Copy TypeScript config
echo "📝 Setting up TypeScript..."
cp tsconfig-rn.json tsconfig.json

echo "✅ Setup complete!"
echo ""
echo "To run the app:"
echo "  Android: npm run android"
echo "  iOS: npm run ios"
echo ""
echo "To start Metro bundler:"
echo "  npm start"
