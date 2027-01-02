import ApiError from "./api-error";

const MAX_BYTES = 16 * 1024;

/** Berhenti membaca begitu lewat batas, jadi header Content-Length palsu tidak berpengaruh. */
export default async function readBody(request: Request, maxBytes = MAX_BYTES) {
  const chunks: Uint8Array[] = [];
  let size = 0;
  const reader = request.body?.getReader();
  for (let part = await reader?.read(); part?.value; part = await reader?.read()) {
    size += part.value.length;
    if (size > maxBytes) throw new ApiError(413, "Isian terlalu besar");
    chunks.push(part.value);
  }
  return Buffer.concat(chunks).toString();
}
