# Todo App - Stage 3 Frontend Wizards

A sophisticated, real-time Todo List application built with React Native (Expo), featuring theme switching and Convex backend integration.

Download APK: https://drive.google.com/file/d/1AuAq1xhmfO_XlL32OQZQ5mmH3b2J7H9N/view?usp=sharing

## ✨ Features

- ✅ **Full CRUD Operations** - Create, Read, Update, Delete todos in real-time
- 🎨 **Theme Switching** - Beautiful light and dark themes with smooth transitions
- 🔍 **Search & Filter** - Find todos quickly with search and filter options
- 📱 **Responsive Design** - Pixel-perfect UI matching Figma designs
- ⚡ **Real-time Sync** - Powered by Convex for instant updates
- 🎯 **Swipe to Delete** - Intuitive gesture controls
- 📝 **Rich Todo Details** - Add descriptions and due dates
- 💾 **Persistent Theme** - Theme preference saved across app restarts

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- Convex account (free tier available)

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd todo-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up Convex**

   ```bash
   # Install Convex CLI globally
   npm install -g convex

   # Initialize Convex
   npx convex dev
   ```

   This will:
   - Create a Convex deployment
   - Generate `.env.local` with your deployment URL
   - Open the Convex dashboard

4. **Configure environment variables**

   ```bash
   # Copy .env.example to .env
   cp .env.example .env

   # Edit .env and add your Convex URL from .env.local
   EXPO_PUBLIC_CONVEX_URL=https://your-deployment-url.convex.cloud
   ```

5. **Start the development server**

   ```bash
   npx expo start
   ```

6. **Run on device/simulator**
   - Press `a` for Android
   - Press `i` for iOS
   - Scan QR code with Expo Go app

## 🏗️ Project Structure

```
todo-app/
├── app/                      # Expo Router pages
│   ├── _layout.tsx          # Root layout with providers
│   └── index.tsx            # Main todo screen
├── components/              # React components
│   ├── TodoItem.tsx        # Individual todo item
│   ├── TodoInput.tsx       # Todo creation form
│   ├── ThemeToggle.tsx     # Theme switch button
│   ├── EmptyState.tsx      # Empty state UI
│   └── SearchBar.tsx       # Search input
├── contexts/               # React contexts
│   └── ThemeContext.tsx   # Theme management
├── convex/                # Convex backend
│   ├── schema.ts         # Database schema
│   ├── todos.ts          # Todo CRUD functions
│   └── _generated/       # Convex generated files
├── constants/            # App constants
│   └── theme.ts         # Theme colors & styling
├── types/               # TypeScript types
│   └── index.ts        # Type definitions
├── app.json            # Expo configuration
├── babel.config.js     # Babel configuration
├── package.json        # Dependencies
└── tsconfig.json       # TypeScript config
```

## 🛠️ Build Commands

### Development

```bash
# Start development server
npx expo start

# Start with cache cleared
npx expo start -c

# Start Convex dev server
npx convex dev
```

### Production Build

```bash
# Build for Android
npx expo build:android

# Build for iOS
npx expo build:ios

# Create APK (using EAS Build)
eas build -p android --profile preview
```

### Testing

```bash
# Run tests
npm test

# Run linter
npm run lint

# Type check
npm run type-check
```

## 🎨 Theme System

The app supports both light and dark themes with smooth transitions:

### Light Theme

- Primary: `#6C63FF` (Purple)
- Background: `#F8F9FE` (Light gray)
- Cards: `#FFFFFF` (White)

### Dark Theme

- Primary: `#8B7FF4` (Light purple)
- Background: `#0F0F23` (Dark blue)
- Cards: `#1A1A2E` (Dark gray)

Theme preference is automatically saved to AsyncStorage.

## 📡 Convex Backend

### Schema

Todos have the following structure:

```typescript
{
  title: string;           // Todo title
  description?: string;    // Optional description
  completed: boolean;      // Completion status
  dueDate?: string;       // Optional due date
  createdAt: number;      // Creation timestamp
  updatedAt: number;      // Last update timestamp
  order: number;          // Display order
}
```

### Available Functions

- `getTodos` - Fetch all todos
- `createTodo` - Create a new todo
- `updateTodo` - Update existing todo
- `toggleTodo` - Toggle completion status
- `deleteTodo` - Delete a todo
- `searchTodos` - Search todos by term
- `updateTodosOrder` - Update display order

## 🔐 Environment Variables

Required environment variables:

```bash
EXPO_PUBLIC_CONVEX_URL=https://your-deployment.convex.cloud
```

Get your Convex URL by:

1. Running `npx convex dev`
2. Copying the URL from `.env.local`
3. Adding it to your `.env` file

## 📱 Running the App

### On Physical Device

1. Install Expo Go from App Store/Play Store
2. Start the dev server: `npx expo start`
3. Scan the QR code with your camera (iOS) or Expo Go (Android)

### On Emulator/Simulator

**Android:**

```bash
npx expo start --android
```

**iOS (Mac only):**

```bash
npx expo start --ios
```

## 🐛 Troubleshooting

### Convex Connection Issues

```bash
# Clear Convex cache
rm -rf .convex
npx convex dev
```

### Metro Bundler Issues

```bash
# Clear cache and restart
npx expo start -c
```

### Build Errors

```bash
# Clean install
rm -rf node_modules
npm install
```

## 📝 Features Checklist

- [x] Create todos with title and description
- [x] Real-time updates with Convex
- [x] Toggle todo completion
- [x] Edit todos inline
- [x] Delete todos with confirmation
- [x] Search todos
- [x] Filter by status (All/Active/Completed)
- [x] Light/Dark theme switching
- [x] Persistent theme preference
- [x] Swipe-to-delete gesture
- [x] Empty states
- [x] Loading indicators
- [x] Responsive design
- [x] Haptic feedback
- [x] Smooth animations

## 🎯 Acceptance Criteria Met

✅ Pixel-perfect implementation of Figma designs  
✅ Smooth theme switching with persistent preferences  
✅ Full CRUD functionality with real-time Convex integration  
✅ Proper error handling for network & validation  
✅ Responsive on all screen sizes  
✅ Clean, modular code structure  
✅ Accessibility compliance

## 📦 Dependencies

### Core

- `expo` - React Native framework
- `react-native` - Mobile framework
- `convex` - Real-time backend

### UI & Animations

- `react-native-reanimated` - Animations
- `react-native-gesture-handler` - Gestures
- `expo-linear-gradient` - Gradients
- `expo-haptics` - Haptic feedback

### State & Storage

- `@react-native-async-storage/async-storage` - Local storage

### Navigation

- `expo-router` - File-based routing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - feel free to use this project for learning and development.

## 👨‍💻 Author

**Frontend Wizards - Stage 3 Submission**

---

**Need Help?** Check the Convex docs at https://docs.convex.dev or Expo docs at https://docs.expo.dev
