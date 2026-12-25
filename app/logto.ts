import type { LogtoNextConfig } from "@logto/next";

const isProduction = process.env.NODE_ENV === "production";

function requiredEnv(name: string, developmentFallback = "") {
  const value = process.env[name];
  if (isProduction && !value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value ?? developmentFallback;
}

export const logtoConfig: LogtoNextConfig = {
  appId: requiredEnv("LOGTO_APP_ID"),
  appSecret: requiredEnv("LOGTO_APP_SECRET"),
  endpoint: process.env.LOGTO_ENDPOINT ?? "https://gely64.logto.app",
  baseUrl: process.env.APP_URL ?? "http://localhost:3000",
  cookieSecret: requiredEnv(
    "LOGTO_COOKIE_SECRET",
    "local-development-cookie-secret-change-me-32"
  ),
  cookieSecure: isProduction
};