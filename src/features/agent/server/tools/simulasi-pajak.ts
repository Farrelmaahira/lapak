import { tool } from "ai";
import { z } from "zod";
import getBusiness from "@/features/business/server/business.service";
import {
  PBJT_FREE_LIMITS,
  PKP_LIMIT,
  PPH_RATE,
  UNKNOWN_PBJT_LIMIT,
} from "@/features/tax/constants";
import simulateTax from "@/features/tax/domain/simulate-tax";
import formatRupiah from "@/lib/format";
import formatMonth from "@/lib/format-month";
import { MONTHS } from "@/lib/months";
import runSafely from "./run-safely";

const simulasiPajak = tool({
  description:
    "Perkiraan pajak kalau pemilik menyebut omzet andaian, misalnya kalau omzetku 30 juta sebulan, pajaknya berapa.",
  inputSchema: z.object({
    omzet: z.number().int().positive().max(1_000_000_000_000),
    per: z.enum(["hari", "bulan", "tahun"]),
  }),
  execute: ({ omzet, per }) =>
    runSafely(async () => {
      const { city, pbjtRate } = await getBusiness();
      const freeLimit = PBJT_FREE_LIMITS[city];
      const result = simulateTax(omzet, per, { rate: pbjtRate, freeLimit });
      const { yearly, monthly, firstDueMonth } = result;
      return {
        anggapan: `Jualan rata sepanjang tahun, ${formatRupiah(omzet)} per ${per}. Sebulan dihitung 30 hari.`,
        omzetSetahun: formatRupiah(yearly),
        omzetSebulan: formatRupiah(monthly),
        bagianBebasPph: formatRupiah(yearly - result.taxable),
        bagianKenaPph: formatRupiah(result.taxable),
        tarifPph: `${PPH_RATE.toLocaleString("id-ID")}%`,
        pphFinalSetahun: formatRupiah(result.pphFinal),
        mulaiBayarPph:
          firstDueMonth === null
            ? "belum kena PPh Final"
            : formatMonth(MONTHS[firstDueMonth]),
        pbjtSebulan: `${formatRupiah(result.pbjtMonthly)}, kalau semua dagangan kena PBJT`,
        ...(freeLimit === undefined && {
          wajibDisampaikan: UNKNOWN_PBJT_LIMIT,
        }),
        lewatBatasTarif:
          yearly > PKP_LIMIT ? "Ya, baca aturan pphLewat dan ppn" : "Tidak",
      };
    }),
});

export default simulasiPajak;
