import { betterAuth, BetterAuthPlugin } from "better-auth";
import { customSession, emailOTP } from "better-auth/plugins";
import { expo } from "@better-auth/expo";
import { genericOAuth, yandex, phoneNumber } from "better-auth/plugins";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "@repo/db";
import dotenv from "dotenv";
export { toNextJsHandler as apiRouteHandler } from "better-auth/next-js";
import { nextCookies } from "better-auth/next-js";

dotenv.config({
  path: "../../.env",
});
export const auth = betterAuth({
  // No database configuration, Better Auth will automatically enable stateless mode
  baseURL: process.env.EXPO_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000",
  basePath: "/api/auth",
  socialProviders: {
    google: {
      clientId: process.env.EXPO_PUBLIC_AUTH_GOOGLE_ID as string,
      clientSecret: process.env.AUTH_GOOGLE_SECRET as string,
      // redirectURI: "/api/auth/callback/google",
    },
  },
  // emailVerification: {
  //   sendVerificationEmail: async ({ user, url, token }) => {
  //     // Send verification email to user
  //   },
  //   sendOnSignUp: false,
  //   sendOnSignIn: false,
  //   autoSignInAfterVerification: true,
  //   expiresIn: 3600, // 1 hour
  // },
  // accountLinking: {
  //   enabled: true,
  //   trustedProviders: ["google", "facebook", "apple"],
  // },
  plugins: [
    expo(),
    phoneNumber({
      allowedAttempts: 3,
      expiresIn: 300,
      sendOTP: ({ phoneNumber, code }, ctx) => {
        // Implement sending OTP code via SMS
        console.log("[BETTER AUTH]: OTP ", code, "sent to phone", phoneNumber);
      },
      verifyOTP: ({ phoneNumber, code }, ctx) => {
        //true if OTP is valid, false otherwise
        if (code.slice(-3) === "555") {
          console.log("[BETTER AUTH]: OTP ", code, "Verified!!!", phoneNumber);
          return true;
        } else {
          console.log("[BETTER AUTH]: OTP ", code, "Not Verified!!!", phoneNumber);
          return false;
        }
      },
      callbackOnVerification: ({ phoneNumber, user }, ctx) => {
        //TODO: create user in DB
        console.log("[BETTER AUTH]: callbackOnVerification ", "phoneNumber:", phoneNumber, "user", user);
      },

      signUpOnVerification: {
        getTempEmail: (phoneNumber) => {
          return `${phoneNumber}@my-site.com`;
        },
      },
    }),
    // customSession(async ({ user, session }) => {
    //   return {
    //     user: {
    //       ...user,
    //       regionCode: 47,
    //     },
    //     session,
    //   };
    // }),
    // emailOTP({
    //   sendVerificationOTP: async ({ email, otp, type }) => {
    //     // Send OTP to user's email
    //   },
    // }),
    genericOAuth({
      config: [
        yandex({
          clientId: process.env.AUTH_YANDEX_CLIENT_ID as string,
          clientSecret: process.env.AUTH_YANDEX_CLIENT_SECRET,
        }),
      ],
    }),
    nextCookies(), // // make sure this is the last plugin in the array
  ],

  // emailAndPassword: {
  //   enabled: true,
  //   disableSignUp: false,
  //   requireEmailVerification: true,
  //   minPasswordLength: 8,
  //   maxPasswordLength: 128,
  //   autoSignIn: true,
  //   sendResetPassword: async ({ user, url, token }) => {
  //     // Send reset password email
  //   },
  //   resetPasswordTokenExpiresIn: 3600, // 1 hour
  //   //   password: {
  //   //     hash: async (password) => {
  //   //       // Custom password hashing
  //   //       return hashedPassword;
  //   //     },
  //   //     verify: async ({ hash, password }) => {
  //   //       // Custom password verification
  //   //       return isValid;
  //   //     },
  //   //   },
  // },

  trustedOrigins: [
    "myapp://",

    // Development mode - Expo's exp:// scheme with local IP ranges
    ...(process.env.NODE_ENV === "development"
      ? [
          "exp://", // Trust any host of the exp:// scheme
          "exp://**", // Trust all Expo URLs (wildcard matching)
          "exp://192.168.*.*:*/**", // Trust 192.168.x.x IP range with any port and path
        ]
      : []),
  ],
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  //   secondaryStorage: {
  // 	use Redis to store session data, verification records
  // },
  // user: {
  //   additionalFields: {
  //     verifiedByAdmin: {
  //       type: "boolean",
  //       required: false,
  //     },
  //     fullName: {
  //       type: "string",
  //       required: false,
  //     },
  //     adress: {
  //       type: "string",
  //       required: false,
  //     },
  //   },
  // },
  //   changeEmail: {
  //     enabled: true,
  //     sendChangeEmailConfirmation: async ({ user, newEmail, url, token }) => {
  //       // Send change email confirmation to the old email
  //     },
  //     updateEmailWithoutVerification: false, // Update email without verification if user is not verified
  //   },
  //   deleteUser: {
  //     enabled: true,
  //     sendDeleteAccountVerification: async ({ user, url, token }) => {
  //       // Send delete account verification
  //     },
  //     beforeDelete: async (user) => {
  //       // Perform actions before user deletion
  //     },
  //     afterDelete: async (user) => {
  //       // Perform cleanup after user deletion
  //     },
  //   },
  // },
  session: {
    //Session configuration
    modelName: "sessions",
    fields: {
      userId: "user_id",
    },
    expiresIn: 604800, // 7 days
    updateAge: 86400, // 1 day
    disableSessionRefresh: true, // Disable session refresh so that the session is not updated regardless of the `updateAge` option. (default: `false`)
    additionalFields: {
      // Additional fields for the session table
      customField: {
        type: "string",
        optional: true,
      },
    },
    storeSessionInDatabase: true, // Store session in database when secondary storage is provided (default: `false`)
    preserveSessionInDatabase: false, // Preserve session records in database when deleted from secondary storage (default: `false`)
    cookieCache: {
      enabled: true, // Enable caching session in cookie (default: `false`)
      maxAge: 300, // 5 minutes
      strategy: "jwt",
    },
  },
  account: {
    modelName: "accounts",
    fields: {
      userId: "user_id",
    },
    encryptOAuthTokens: false, // Encrypt OAuth tokens before storing them in the database
    storeStateStrategy: "database", // Store OAuth state payload in verification storage
    storeAccountCookie: true, // Store provider account data after OAuth flow in an encrypted cookie (useful for database-less flows)
    accountLinking: {
      enabled: true,
      trustedProviders: ["google", "yandex", "email-password"], // or async (request) => ["google", "github"]
      allowDifferentEmails: false,
    },
  },
});
