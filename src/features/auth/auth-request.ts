import ApiError from "@/lib/api/api-error";
import authErrorMessage, { type AuthError } from "./auth-error-message";

type AuthResult<T> =
  | { data: T; error: null }
  | { data: null; error: AuthError };

export default async function authRequest<T>(request: Promise<AuthResult<T>>) {
  const { data, error } = await request.catch(() => ({
    data: null,
    error: { status: 0 } as AuthError,
  }));
  if (error) throw new ApiError(error.status, authErrorMessage(error));
  return data as NonNullable<T>;
}
