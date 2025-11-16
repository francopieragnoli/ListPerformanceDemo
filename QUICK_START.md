# Quick Start Guide

## Installation

```bash
# Install dependencies
npm install
```

## Running the App

### Option 1: iOS (macOS only)

```bash
# Install iOS dependencies
cd ios
bundle install
bundle exec pod install
cd ..

# Run the app
npm run ios
```

### Option 2: Android

```bash
# Run the app (make sure Android emulator is running)
npm run android
```

### Option 3: Start Metro separately

```bash
# Terminal 1: Start Metro
npm start

# Terminal 2: Run iOS
npm run ios

# OR Run Android
npm run android
```

## What You'll See

The app opens with 3 tabs at the bottom:

1. **FlashList** - Shopify's high-performance list
2. **Recycler** - Flipkart's RecyclerListView
3. **FlatList** - React Native's native FlatList

Each tab shows:
- 500 WhatsApp-style messages
- Real-time FPS counter (top-right)
- Smooth scrolling performance

## Performance Testing

Scroll through each list and observe:
- FPS counter color (green = good, orange = okay, red = bad)
- Smoothness of scrolling
- Any blank spaces during scroll

**Note**: Debug builds are slower. For accurate performance metrics, use Release builds:

```bash
# iOS Release
npm run ios -- --configuration Release

# Android Release
npm run android -- --variant=release
```

## Troubleshooting

### iOS Pod Issues
```bash
cd ios
pod cache clean --all
bundle exec pod install --repo-update
cd ..
```

### Metro Issues
```bash
npm start -- --reset-cache
```

### TypeScript Errors
```bash
npx tsc --noEmit
```

## Project Structure

```
src/
├── components/     # Atomic Design components
│   ├── atoms/      # Basic UI elements
│   ├── molecules/  # Composite components
│   └── organisms/  # Complex components
├── data/           # Mock data
├── navigation/     # Navigation setup
├── screens/        # Three list screens
└── types/          # TypeScript types
```

## Key Files

- `App.tsx` - Main app entry
- `src/data/mockMessages.ts` - Message data (change count here)
- `src/screens/*` - List implementations
- `src/components/organisms/PerformanceMonitor.tsx` - FPS counter

## Resources

- [README.md](README.md) - Full documentation
- [DEVELOPMENT.md](DEVELOPMENT.md) - Developer guide
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Detailed overview
