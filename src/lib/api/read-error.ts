import ApiError from "./api-error";

export default async function readError(response: Response) {
  const json = await response.json().catch(() => null);
  const { message = "Server bermasalah, coba lagi", fields } =
    json?.error ?? {};
  return new ApiError(response.status, message, fields);
}
