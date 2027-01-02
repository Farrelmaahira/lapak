import ApiError from "@/lib/api/api-error";
import findCorrections from "./find-corrections";

export default async function assertNoCorrection(signal?: AbortSignal) {
  const corrections = await findCorrections(signal);
  if (corrections.length === 0) return;
  throw new ApiError(
    409,
    `Masih ada ${corrections.length} koreksi data yang harus diputuskan pemilik dulu`,
  );
}
