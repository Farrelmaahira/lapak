import { tool } from "ai";
import { z } from "zod";
import getProducts from "@/features/products/server/products.service";
import getSales from "@/features/sales/server/sales.service";
import { PPH_FREE_LIMIT } from "@/features/tax/constants";
import getTaxMonths from "@/features/tax/server/tax-months.service";
import ApiError from "@/lib/api/api-error";
import formatRupiah from "@/lib/format";
import { MONTHS } from "@/lib/months";
import sumBy from "@/lib/sum-by";
import runSafely from "./run-safely";

const month = z.enum(MONTHS);

const rekapOmzet = tool({
  description:
    "Omzet per bulan, bagian yang kena dan tidak kena PBJT, jualan hari terakhir, dagangan terlaris, dan jarak ke batas pajak.",
  inputSchema: z.object({ dari: month, sampai: month }),
  execute: ({ dari, sampai }) =>
    runSafely(async () => {
      const [months, products, { summary }] = await Promise.all([
        getTaxMonths(),
        getProducts(),
        getSales(),
      ]);
      const picked = months.slice(
        MONTHS.indexOf(dari),
        MONTHS.indexOf(sampai) + 1,
      );
      if (picked.length === 0)
        throw new ApiError(422, "Tidak ada data di rentang bulan itu");
      const total = sumBy(picked, ({ omzet }) => omzet);
      const withPbjt = sumBy(picked, ({ omzetPbjt }) => omzetPbjt);
      const yearToDate = sumBy(months, ({ omzet }) => omzet);
      const best = products
        .toSorted((a, b) => b.revenue - a.revenue)
        .slice(0, 3);
      return {
        omzet: formatRupiah(total),
        kenaPbjt: formatRupiah(withPbjt),
        tidakKenaPbjt: formatRupiah(total - withPbjt),
        perBulan: Object.fromEntries(
          picked.map((m) => [m.month, formatRupiah(m.omzet)]),
        ),
        hariTerakhir: `${formatRupiah(summary.today)} dari ${summary.todayCount} transaksi`,
        omzetSetahun: formatRupiah(yearToDate),
        sisaBatasBebasPph: formatRupiah(
          Math.max(0, PPH_FREE_LIMIT - yearToDate),
        ),
        terlarisBulanTerakhir: best.map(
          ({ name, revenue }) => `${name} ${formatRupiah(revenue)}`,
        ),
      };
    }),
});

export default rekapOmzet;
