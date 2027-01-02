import { resetPasswordSchema } from "@/features/auth/schema";
import resetPassword from "@/features/auth/server/reset-password";
import handle from "@/lib/api/handle";
import parseBody from "@/lib/api/parse-body";

export const POST = handle(
  async (request) => resetPassword(await parseBody(request, resetPasswordSchema)),
  204,
);
