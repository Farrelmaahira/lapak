import ApiError from "@/lib/api/api-error";
import { authClient } from "@/lib/auth-client";
import authRequest from "./auth-request";
import type { TwoFactorSetup } from "./types";

export default async function startTwoFactor(
  password: string,
): Promise<TwoFactorSetup> {
  const result = await authRequest(authClient.twoFactor.enable({ password }));
  if (result.method !== "totp") {
    throw new ApiError(500, "Server bermasalah, coba lagi.");
  }
  const { totpURI, backupCodes } = result;
  const secret = new URL(totpURI).searchParams.get("secret") ?? "";
  return { totpURI, secret, backupCodes };
}
