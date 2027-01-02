import { connection } from "next/server";
import getRegions from "@/features/regions/get-regions";
import handle from "@/lib/api/handle";

export const GET = handle(async () => {
  await connection();
  return getRegions();
});
