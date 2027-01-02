import ApiError from "./api/api-error";
import readError from "./api/read-error";

interface ApiOptions {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
}

export default async function api<T>(path: string, options: ApiOptions = {}): Promise<T> {
  const { method = "GET", body } = options;
  const response = await fetch(`/api${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  }).catch(() => {
    throw new ApiError(0, "Koneksi terputus, coba lagi");
  });
  if (!response.ok) throw await readError(response);
  const json = await response.json().catch(() => null);
  return json?.data;
}
