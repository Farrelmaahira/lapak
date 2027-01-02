import { tool } from "ai";
import { z } from "zod";
import ApiError from "@/lib/api/api-error";
import { MONTHS } from "@/lib/months";
import proposeCorrections from "../propose-corrections";
import proposeTax from "../propose-tax";
import runSafely from "./run-safely";

const buatTugas = tool({
  description:
    "Simpan usulan jadi kartu yang diputuskan pemilik. Koreksi data selalu didahulukan. Kalau datanya sudah rapi, isinya PPh Final dan PBJT bulan yang disebut.",
  inputSchema: z.object({ bulan: z.enum(MONTHS).optional() }),
  execute: ({ bulan }, { abortSignal }) =>
    runSafely(async () => {
      const corrections = await proposeCorrections(abortSignal);
      if (corrections) return corrections;
      if (!bulan) throw new ApiError(422, "Sebutkan pajak bulan apa");
      return proposeTax(bulan);
    }),
});

export default buatTugas;
