import ApiError from "./api-error";

export default function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    throw new ApiError(400, "Isi permintaan bukan JSON yang benar");
  }
}
