# List Performance Demo

A modern, production-ready React Native application that compares the performance of three list rendering approaches: **FlashList**, **RecyclerListView**, and **FlatList** (React Native's native implementation).

## Overview

This app simulates a WhatsApp-like chat interface with 500+ messages to demonstrate the performance characteristics of different list implementations. Each tab uses a different list library, allowing you to compare their performance side-by-side.

## Features

- **TypeScript** for type safety
- **Atomic Design** component architecture (atoms, molecules, organisms)
- **React Navigation** with bottom tabs
- **Real-time Performance Monitoring** showing FPS and frame count
- **WhatsApp-style UI** with message bubbles, avatars, timestamps, and status icons
- **Mixed Content** including text messages, images, and varying message lengths

## Technology Stack

- **React Native 0.82.1**
- **TypeScript**
- **React Navigation** (Bottom Tabs)
- **@shopify/flash-list** - High-performance list component
- **recyclerlistview** - Recycling-based list view
- **FlatList** - React Native's built-in list component
- **react-native-safe-area-context** - Safe area handling
- **react-native-gesture-handler** - Gesture support

## Project Structure

```
src/
├── components/
│   ├── atoms/           # Basic UI elements
│   │   ├── Avatar.tsx
│   │   ├── MessageBubble.tsx
│   │   ├── StatusIcon.tsx
│   │   └── Timestamp.tsx
│   ├── molecules/       # Composite components
│   │   └── MessageItem.tsx
│   └── organisms/       # Complex components
│       └── PerformanceMonitor.tsx
├── data/
│   └── mockMessages.ts  # Mock chat data
├── navigation/
│   ├── AppNavigator.tsx
│   └── types.ts
├── screens/
│   ├── FlashListScreen.tsx
│   ├── RecyclerListViewScreen.tsx
│   └── LegendListScreen.tsx
└── types/
    └── message.types.ts
```

## Performance Comparison

Each screen includes a real-time performance monitor showing:
- **FPS (Frames Per Second)**: Green (55+), Orange (40-54), Red (<40)
- **Frame Count**: Total frames rendered

### List Libraries Comparison

| Library | Pros | Cons |
|---------|------|------|
| **FlashList** | Excellent performance, easy API, automatic blanking prevention | Additional dependency |
| **RecyclerListView** | Very efficient recycling, granular control | More complex setup, requires layout provider |
| **FlatList (Native)** | Built-in, no extra dependencies, familiar API | Lower performance with large lists |

---

This is a [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
