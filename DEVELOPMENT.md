# Development Guide

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Xcode (for iOS development)
- Android Studio (for Android development)
- CocoaPods (for iOS)

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **iOS Setup** (macOS only)
   ```bash
   cd ios
   bundle install
   bundle exec pod install
   cd ..
   ```

3. **Start Metro Bundler**
   ```bash
   npm start
   ```

4. **Run the App**

   **iOS:**
   ```bash
   npm run ios
   ```

   **Android:**
   ```bash
   npm run android
   ```

## Architecture

### Atomic Design Pattern

The app follows the Atomic Design methodology for component organization:

#### Atoms (Basic Building Blocks)
- `Avatar`: User avatar with initials fallback
- `MessageBubble`: Chat message bubble with styling
- `Timestamp`: Time display for messages
- `StatusIcon`: Message delivery status indicators (sent/delivered/read)

#### Molecules (Composite Components)
- `MessageItem`: Combines bubble, timestamp, and status icon

#### Organisms (Complex Components)
- `PerformanceMonitor`: Real-time FPS and frame counter

### Data Layer

**Mock Data Generation** (`src/data/mockMessages.ts`)
- Generates 500 WhatsApp-style messages
- Includes varied content: text, images, emojis
- Different message lengths for realistic testing
- Configurable message count

**Type System** (`src/types/message.types.ts`)
- Strong TypeScript typing for all data structures
- Message interface with sender, type, status
- Contact interface for user information

### Navigation

**Bottom Tab Navigation** (`src/navigation/AppNavigator.tsx`)
- 3 tabs: FlashList, RecyclerListView, Legend List
- WhatsApp-inspired color scheme
- Consistent header styling

### Screens

#### FlashList Screen
Uses Shopify's FlashList with:
- `estimatedItemSize` for optimal performance
- `getItemType` for efficient rendering
- Automatic blank space prevention

#### RecyclerListView Screen
Uses Flipkart's RecyclerListView with:
- Custom `DataProvider` for data management
- `LayoutProvider` for precise item sizing
- View type optimization for different message types

#### Legend List Screen
Uses Legend App's List with:
- Simple API similar to FlashList
- Built-in performance optimizations
- Minimal configuration required

## Performance Monitoring

Each screen includes a real-time performance monitor showing:

- **FPS (Frames Per Second)**
  - Green: 55+ FPS (Excellent)
  - Orange: 40-54 FPS (Good)
  - Red: <40 FPS (Needs optimization)

- **Frame Count**: Total rendered frames since mount

## Customization

### Changing Message Count

Edit `src/data/mockMessages.ts`:

```typescript
export const MOCK_MESSAGES = generateMessages(1000); // Change to desired count
```

### Modifying Message Templates

Edit the `sampleMessages` array in `src/data/mockMessages.ts` to add custom message patterns.

### Styling

- Colors defined inline in component StyleSheets
- WhatsApp color scheme:
  - Primary: `#075E54` (dark green)
  - User bubble: `#DCF8C6` (light green)
  - Contact bubble: `#FFFFFF` (white)
  - Background: `#ECE5DD` (beige)

### Adding New List Libraries

1. Install the library: `npm install <library-name>`
2. Create a new screen in `src/screens/`
3. Add to navigation in `src/navigation/AppNavigator.tsx`
4. Implement with `MessageItem` component

## Testing Performance

### How to Test

1. Launch the app
2. Switch between tabs to compare list libraries
3. Observe FPS counter while scrolling
4. Note any blank spaces or janking
5. Test on both debug and release builds

### Release Build Testing

For accurate performance metrics:

**iOS:**
```bash
npm run ios -- --configuration Release
```

**Android:**
```bash
npm run android -- --variant=release
```

> Note: Release builds are significantly faster than debug builds

## Common Issues

### iOS Pod Installation Fails

```bash
cd ios
pod cache clean --all
bundle exec pod install --repo-update
cd ..
```

### Metro Bundler Issues

```bash
npm start -- --reset-cache
```

### Performance Issues in Debug Mode

This is expected. Always test performance in Release mode for accurate metrics.

## Best Practices Implemented

1. **Memoization**: Components use `React.memo` where appropriate
2. **Key Extraction**: Unique keys for all list items
3. **Type Safety**: Full TypeScript coverage
4. **Component Reusability**: Atomic design enables easy reuse
5. **Performance Monitoring**: Real-time metrics for comparison
6. **Consistent Styling**: Shared design language across screens

## Next Steps

- Add pull-to-refresh functionality
- Implement message search
- Add infinite scrolling with pagination
- Create performance benchmark suite
- Add automated tests
- Implement dark mode
- Add haptic feedback
- Create performance reports

## Resources

- [FlashList Documentation](https://shopify.github.io/flash-list/)
- [RecyclerListView Documentation](https://github.com/Flipkart/recyclerlistview)
- [Legend List Documentation](https://legendapp.com/open-source/list/)
- [React Navigation](https://reactnavigation.org/)
- [Atomic Design Methodology](https://bradfrost.com/blog/post/atomic-web-design/)
