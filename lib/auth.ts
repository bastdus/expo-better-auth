import { expoClient } from "@better-auth/expo/client";
import { createAuthClient } from "better-auth/react";
import * as SecureStore from "expo-secure-store";

export const authClient = createAuthClient({
  baseURL:
    process.env.NODE_ENV === "production"
      ? "https://my-api-server.com" // TODO: Change to your API server URL in production
      : "http://localhost:3000", // TODO: Change to your API server URL in development
  plugins: [
    expoClient({
      scheme: "myapp", // TODO: Change to your app's scheme
      storagePrefix: "myapp", // TODO: Change to your app's storage prefix
      storage: SecureStore,
    }),
  ],
});
