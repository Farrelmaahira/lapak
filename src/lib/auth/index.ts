import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { after } from "next/server";
import { prisma } from "../prisma";
import { mailExistingAccount, mailPasswordReset, mailVerification } from "./mails";
import validateAuthBody from "./validate-auth-body";

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 72,
    // Membuat jawaban daftar sama untuk email baru dan email yang sudah terdaftar.
    requireEmailVerification: true,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: mailPasswordReset,
    onExistingUserSignUp: mailExistingAccount,
  },
  emailVerification: {
    sendOnSignUp: true,
    sendOnSignIn: true,
    autoSignInAfterVerification: true,
    sendVerificationEmail: mailVerification,
  },
  user: {
    additionalFields: {
      termsAcceptedAt: { type: "date", required: false, input: false, returned: false },
    },
  },
  databaseHooks: {
    user: {
      create: { before: async (user) => ({ data: { ...user, termsAcceptedAt: new Date() } }) },
    },
  },
  hooks: { before: validateAuthBody },
  rateLimit: {
    enabled: true,
    storage: "database",
    customRules: {
      "/sign-in/email": { window: 60, max: 5 },
      "/sign-up/email": { window: 60, max: 3 },
      "/request-password-reset": { window: 300, max: 3 },
      "/send-verification-email": { window: 300, max: 3 },
      "/reset-password": { window: 60, max: 5 },
    },
  },
  // Email dikirim setelah respons, supaya lama respons tidak membocorkan email mana yang terdaftar.
  advanced: { backgroundTasks: { handler: (task) => after(() => task) } },
  plugins: [nextCookies()],
});
