import checks from "@/dummy/spt-checks";
import year from "@/dummy/year";
import findDecision from "@/features/agent/domain/find-decision";
import getDecisions from "@/features/agent/server/decisions.service";
import getBusiness from "@/features/business/server/business.service";
import formatRupiah from "@/lib/format";
import sumBy from "@/lib/sum-by";
import { PPH_FREE_LIMIT } from "../constants";
import type { SptDraft } from "../types";
import getTaxMonths from "./tax-months.service";

export default async function getSptDraft(): Promise<SptDraft> {
  const [taxMonths, business, decisions] = await Promise.all([
    getTaxMonths(),
    getBusiness(),
    getDecisions(),
  ]);
  const months = taxMonths.map(({ month, omzet, pbjt, pphFinal }) => {
    const decided = (tax: "pphFinal" | "pbjt", fallback: number) => {
      const decision = findDecision(decisions, { kind: "tax", tax, month });
      return decision?.kind === "rejected"
        ? fallback
        : (decision?.amount ?? fallback);
    };
    return {
      month,
      omzet,
      pbjt: decided("pbjt", pbjt),
      pphFinal: decided("pphFinal", pphFinal),
    };
  });
  const omzet = sumBy(months, (month) => month.omzet);
  const pphFinal = formatRupiah(sumBy(months, (month) => month.pphFinal));
  return {
    year,
    summary: [
      { label: "Nama", value: business.owner },
      { label: "Usaha", value: business.name },
      { label: "Omzet setahun", value: formatRupiah(omzet) },
      {
        label: "Bagian bebas pajak",
        value: formatRupiah(Math.min(omzet, PPH_FREE_LIMIT)),
      },
      {
        label: "Omzet kena PPh Final",
        value: formatRupiah(Math.max(0, omzet - PPH_FREE_LIMIT)),
      },
      { label: "PPh Final setahun", value: pphFinal },
      { label: "Sudah disetor", value: formatRupiah(0) },
      { label: "Masih perlu disetor", value: pphFinal, strong: true },
    ],
    checks: [
      {
        label: "NPWP",
        detail: business.npwp ? "Sudah terisi" : "Isi dulu di halaman Usahaku",
        isComplete: business.npwp !== "",
      },
      ...checks,
    ],
    months,
  };
}
