import { APICallError, LoadAPIKeyError, RetryError } from "ai";
import ApiError from "@/lib/api/api-error";

export default function agentErrorMessage(error: unknown): string {
  if (error instanceof ApiError) return error.message;
  const cause = RetryError.isInstance(error) ? error.lastError : error;
  if (cause instanceof Error && cause.name === "AbortError")
    return "Jawabannya dihentikan";

  const detail =
    cause instanceof Error ? `${cause.name}: ${cause.message}` : cause;
  console.error("Bendahara gagal:", detail);
  if (cause instanceof Error && cause.name === "TimeoutError") {
    return "Bendahara kelamaan mikir, coba lagi";
  }
  if (LoadAPIKeyError.isInstance(cause)) return "Bendahara belum tersambung";
  if (!APICallError.isInstance(cause))
    return "Bendahara lagi bermasalah, coba lagi";
  if (cause.statusCode === 429)
    return "Bendahara lagi penuh, coba semenit lagi atau setelah jam 15.00 WIB";
  if (cause.statusCode === 401 || cause.statusCode === 403)
    return "Bendahara belum tersambung";
  return "Layanan AI lagi gangguan, coba lagi nanti";
}
