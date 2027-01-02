import ApiError from "@/lib/api/api-error";

export default async function runSafely<Output>(
  run: () => Promise<Output>,
): Promise<Output> {
  try {
    return await run();
  } catch (error) {
    if (error instanceof ApiError) throw error;
    console.error("Alat Bendahara gagal:", error);
    throw new ApiError(500, "Datanya sedang tidak bisa dibaca");
  }
}
