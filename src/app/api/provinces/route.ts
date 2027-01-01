import { connection } from "next/server";
import getRegions from "@/features/regions/get-regions";
import handle from "@/lib/api/handle";

export const GET = handle(async () => {
  // Tanpa ini hasilnya dibekukan saat build, termasuk galat kalau sumbernya sedang mati.
  await connection();
  return getRegions();
});
