import ApiError from "@/lib/api/api-error";
import authErrorMessage, { type AuthError } from "./auth-error-message";

/** Galat Better Auth diubah jadi ApiError berbahasa Indonesia. Kode di `allow` dikembalikan. */
export default async function authRequest(
  request: Promise<{ error: AuthError | null }>,
  allow?: string,
) {
  const { error } = await request.catch(() => ({ error: { status: 0 } as AuthError }));
  if (!error) return null;
  if (error.code && error.code === allow) return error.code;
  throw new ApiError(error.status, authErrorMessage(error));
}
