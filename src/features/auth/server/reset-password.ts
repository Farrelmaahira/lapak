import ApiError from "@/lib/api/api-error";
import { auth } from "@/lib/auth";
import countAttempts from "@/lib/auth/count-attempts";
import { prisma } from "@/lib/prisma";
import type { ResetPasswordInput } from "../schema";
import consumeBackupCode from "./consume-backup-code";

const MAX_ATTEMPTS = 5;

export default async function resetPassword(input: ResetPasswordInput) {
  const { email, code, password } = input;
  if ((await countAttempts(`reset|${email}`)) > MAX_ATTEMPTS) {
    throw new ApiError(429, "Terlalu banyak percobaan. Coba lagi sebentar.");
  }
  const user = await prisma.user.findUnique({
    where: { email, twoFactorEnabled: true },
    include: { twoFactor: true },
  });
  if (!user?.twoFactor || !(await consumeBackupCode(user.twoFactor, code))) {
    throw new ApiError(422, "Email atau kode cadangan salah.");
  }
  const { internalAdapter, password: hasher } = await auth.$context;
  await internalAdapter.updatePassword(user.id, await hasher.hash(password));
  await internalAdapter.deleteUserSessions(user.id);
}
