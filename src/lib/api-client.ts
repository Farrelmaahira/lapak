import ApiError from "./api/api-error";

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
  const json = await response.json().catch(() => null);
  if (!response.ok) {
    const { message = "Server bermasalah, coba lagi", fields } = json?.error ?? {};
    throw new ApiError(response.status, message, fields);
  }
  return json?.data;
}
