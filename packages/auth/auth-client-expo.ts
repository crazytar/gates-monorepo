import { createAuthClient } from "better-auth/react";
import { expoClient } from "@better-auth/expo/client";
import * as SecureStore from "expo-secure-store";
import Constants from "expo-constants";
import dotenv from "dotenv";
dotenv.config({
  path: "../../.env",
});
import { phoneNumberClient } from "better-auth/client/plugins";
export const authClientExpo = createAuthClient({
  baseURL: process.env.EXPO_PUBLIC_BETTER_AUTH_URL, // Base URL of your Better Auth backend.
  basePath: "/api/auth",
  disableDefaultFetchPlugins: true,
  plugins: [
    expoClient({
      scheme: Constants.expoConfig?.scheme as string,
      storagePrefix: Constants.expoConfig?.scheme as string,
      storage: SecureStore,
    }),
    phoneNumberClient(),
  ],
});
/* Чтобы настроить OAuth (например, для входа через Google) в проекте с Expo и Better Auth, сначала нужно получить Client ID и Client Secret у провайдера — обычно это Google Cloud Console.
console.cloud.google.com --> APIs & Services → Credentials -->  «Create Credentials» → OAuth 2.0 Client ID --> Web application
 1. use a tunneling service like ngrok to expose your backend and register the ngrok HTTPS URL as your Google redirect URI, 
 2. we use local domain  lvh.me mapped to 127.0.0.1. Just add "127.0.0.1 lvh.me" to C:\Windows\System32\drivers\etc\hosts
 */
/* For Expo + Better Auth, Google should redirect to your backend (e.g., http://192.168.1.201:3000/api/auth/callback/google - not allowed by Google so we use tunnel or lvh.me ), not directly to your app's custom scheme. The backend then completes the OAuth flow and redirects to your Expo app using the custom scheme deep link (like myapp://...), passing the session cookie as a query parameter. */
