import { createAuthClient } from "better-auth/react";
import dotenv from "dotenv";
dotenv.config({
  path: "../../.env",
});
const baseURL = (typeof process !== "undefined" && process.env?.NEXT_PUBLIC_API_URL) || "http://localhost:3000";

export const authClientNext = createAuthClient({ baseURL });
