import { APIError, createAuthMiddleware } from "better-auth/api";
import { z } from "zod";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
} from "@/features/auth/schema";
import limitByEmail from "./limit-by-email";

const SCHEMAS: Record<string, z.ZodType> = {
  "/sign-in/email": loginSchema,
  "/sign-up/email": registerSchema,
  "/request-password-reset": forgotPasswordSchema,
  "/reset-password": resetPasswordSchema,
};

/** Aturan form diulang di server. Field di luar skema, misalnya `role`, ditolak. */
const validateAuthBody = createAuthMiddleware(async (ctx) => {
  const schema = SCHEMAS[ctx.path];
  if (!schema) return;
  const result = schema.safeParse(ctx.body);
  if (!result.success) {
    const { fieldErrors } = z.flattenError(result.error);
    throw new APIError("UNPROCESSABLE_ENTITY", { code: "INVALID_INPUT", fields: fieldErrors });
  }
  if (ctx.path === "/sign-in/email") await limitByEmail(loginSchema.parse(ctx.body).email);
  return { context: { body: result.data } };
});

export default validateAuthBody;
