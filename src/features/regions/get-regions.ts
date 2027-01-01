import { cacheLife } from "next/cache";
import { z } from "zod";
import ApiError from "@/lib/api/api-error";

const SOURCE = "https://wilayah.id/api";

const responseSchema = z.object({
  data: z.array(z.object({ code: z.string(), name: z.string() })).min(1),
});

export type Region = z.output<typeof responseSchema>["data"][number];

/** Kode resmi Kemendagri. Tanpa `province` isinya provinsi, dengan `province` isinya kota. */
export default async function getRegions(province?: string): Promise<Region[]> {
  "use cache";
  cacheLife("days");
  const path = province ? `regencies/${province}` : "provinces";
  const response = await fetch(`${SOURCE}/${path}.json`, {
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);
  const result = responseSchema.safeParse(await response?.json().catch(() => null));
  if (!result.success) throw new ApiError(503, "Daftar daerah belum bisa dimuat, coba lagi");
  return result.data.data;
}
