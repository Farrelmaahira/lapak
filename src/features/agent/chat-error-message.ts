import ApiError from "@/lib/api/api-error";
import parseJson from "@/lib/api/parse-json";

const UNKNOWN = "Server bermasalah, coba lagi";

export default function chatErrorMessage(error: Error): string {
  if (error instanceof TypeError) return "Koneksi terputus, coba lagi";
  if (error instanceof ApiError) return error.message;
  try {
    const body = parseJson(error.message) as {
      error?: { message?: string };
    } | null;
    return body?.error?.message ?? UNKNOWN;
  } catch {
    return UNKNOWN;
  }
}
