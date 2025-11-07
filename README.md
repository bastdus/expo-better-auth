# Expo + Better Auth Integration

A complete authentication setup for Expo applications using Better Auth, featuring cross-platform support (iOS, Android, and Web) with secure session management.

## 📋 Table of Contents

- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
  - [Step 1: Install Required Dependencies](#step-1-install-required-dependencies)
  - [Step 2: Initialize Better Auth Client](#step-2-initialize-better-auth-client)
  - [Step 3: Configure Deep Linking Scheme](#step-3-configure-deep-linking-scheme)
  - [Step 4: Configure Metro Bundler](#step-4-configure-metro-bundler)
  - [Step 5: Backend Configuration](#step-5-backend-configuration)
- [Platform-Specific Notes](#platform-specific-notes)
- [Usage](#usage)
- [Troubleshooting](#troubleshooting)

## 📁 Project Structure

This project includes the following directories:

- `app/` - Application screens and routing
- `assets/` - Images and static resources
- `lib/` - Authentication client and utilities

## ✅ Prerequisites

- Node.js (v18 or higher)
- Expo CLI
- A Better Auth backend server running
- Expo App running `npx create-expo-app@latest myapp`

## 🚀 Installation

### Step 1: Install Required Dependencies

Install the `expo-secure-store` package to securely store session data and cookies:

```bash
npm install expo-secure-store
```

This package is essential for:

- **Secure Cookie Management**: Stores authentication cookies securely on the device
- **Session Persistence**: Maintains user sessions across app restarts

## ⚙️ Configuration

### Step 2: Initialize Better Auth Client

Create or update `lib/auth.ts` with the Better Auth client configuration:

```typescript
// lib/auth.ts
import { createAuthClient } from "better-auth/react";
import { expoClient } from "@better-auth/expo/client";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

export const authClient = createAuthClient({
  baseURL: "http://localhost:3000",
  plugins: [
    expoClient({
      scheme: "myapp", // Replace with your app's scheme
      storagePrefix: "myapp",
      storage: SecureStore,
    }),
  ],
});
```

### Step 3: Configure Deep Linking Scheme

Better Auth uses deep links to redirect users back to your app after authentication (e.g., OAuth flows).

#### 3.1 Configure `app.json`

Add your app's scheme to the Expo configuration:

```json
{
  "expo": {
    "scheme": "myapp"
  }
}
```

### Step 4: Configure Metro Bundler

Enable package exports resolution in Metro to properly handle Better Auth imports.

#### 4.1 Create or Update `metro.config.js`

If you don't have a `metro.config.js` file, generate it:

```bash
npx expo customize metro.config.js
```

Then update the configuration:

```javascript
// metro.config.js
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// Enable package exports for Better Auth
config.resolver.unstable_enablePackageExports = true;

module.exports = config;
```

#### 4.2 Clear Metro Cache

After making changes to Metro configuration, always clear the cache:

```bash
npx expo start --clear
```

### Step 5: Backend Configuration

Configure your Better Auth backend to accept requests from your Expo app.

#### 5.1 Add Trusted Origins

Update your Better Auth configuration on the backend:

```typescript
// auth.ts (backend)
import { betterAuth } from "better-auth";

export const auth = betterAuth({
  // ... other configuration

  // Add trusted origins for Expo
  trustedOrigins: [
    // Deep linking schemes
    "myapp://",
    "myapp://*",

    // Development servers
    "http://localhost:8081", // Expo web
    "exp://", // expo app
  ],

  // Disable CSRF check for mobile apps
  advanced: {
    disableCSRFCheck: true,
    crossSubDomainCookies: {
      enabled: true,
    },
  },
});
```

#### 5.2 Configure CORS

Add CORS configuration to accept requests from Expo:

```typescript
// Example with Express
import cors from "cors";

app.use(
  cors({
    origin: ["http://localhost:8081", "exp://*"],
    credentials: true,
  })
);
```

## 🎯 Usage

### Sign Up

```typescript
import { authClient } from "@/lib/auth";

const handleSignUp = async () => {
  const response = await authClient.signUp.email({
    name: "John Doe",
    email: "john@example.com",
    password: "securepassword123",
  });

  if (response.error) {
    console.error("Sign up failed:", response.error);
  } else {
    console.log("Sign up successful:", response.data);
  }
};
```

### Sign In

```typescript
import { authClient } from "@/lib/auth";

const handleSignIn = async () => {
  const response = await authClient.signIn.email({
    email: "john@example.com",
    password: "securepassword123",
  });

  if (response.error) {
    console.error("Sign in failed:", response.error);
  } else {
    console.log("Sign in successful:", response.data);
  }
};
```

## 🐛 Troubleshooting

### CORS Error

**Error**: `Access to fetch has been blocked by CORS policy`

**Solution**: Ensure your backend is configured with proper CORS headers and includes all Expo development server origins.

### Network Request Failed on Android

**Error**: `TypeError: Network request failed`

**Solution**:

- Use `10.0.2.2` instead of `localhost` for Android Emulator
- For physical devices, use your computer's local IP address

### Missing Origin Error

**Error**: `MISSING_OR_NULL_ORIGIN`

**Solution**: The client configuration includes the `Origin` header in `fetchOptions`. Ensure this is present in `lib/auth.ts`.

### Metro Bundler Errors

**Error**: Module resolution errors

**Solution**:

1. Ensure `unstable_enablePackageExports` is set to `true` in `metro.config.js`
2. Clear the cache: `npx expo start --clear`

## 📚 Additional Resources

- [Better Auth Documentation](https://better-auth.com)
- [Expo Documentation](https://docs.expo.dev)
- [React Native Documentation](https://reactnative.dev)
