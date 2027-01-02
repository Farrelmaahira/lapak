import { tool } from "ai";
import { z } from "zod";
import { UNKNOWN_PBJT_LIMIT } from "@/features/tax/constants";
import getTaxMonths from "@/features/tax/server/tax-months.service";
import formatRupiah from "@/lib/format";
import { MONTHS } from "@/lib/months";
import decisionLabels from "../../decision-labels";
import findDecision from "../../domain/find-decision";
import type { TaxKind } from "../../types";
import assertNoCorrection from "../assert-no-correction";
import buildTaxTask from "../build-tax-task";
import getDecisions from "../decisions.service";
import runSafely from "./run-safely";

const hitungPajak = tool({
  description:
    "Untuk menjawab berapa dan kenapa: nominal PPh Final dan PBJT satu bulan, tenggat, alasan, dan langkah hitungnya. Ditolak kalau masih ada koreksi data yang belum diputuskan.",
  inputSchema: z.object({ bulan: z.enum(MONTHS) }),
  execute: ({ bulan }, { abortSignal }) =>
    runSafely(async () => {
      await assertNoCorrection(abortSignal);
      const [months, decisions] = await Promise.all([
        getTaxMonths(),
        getDecisions(),
      ]);
      const explain = (tax: TaxKind) => {
        const action = { kind: "tax", tax, month: bulan } as const;
        const task = buildTaxTask(action, months);
        const decision = findDecision(decisions, action);
        return {
          keputusanPemilik: decision
            ? `${decisionLabels[decision.kind].label}, ${formatRupiah(decision.amount ?? 0)}`
            : "belum diputuskan",
          tenggat: task.detail,
          alasan: task.reason,
          langkah: task.steps?.map(({ label, value }) => `${label}: ${value}`),
        };
      };
      const needsPbjtCheck = months.some(
        (item) => item.month === bulan && item.needsPbjtCheck,
      );
      return {
        pphFinal: explain("pphFinal"),
        pbjt: explain("pbjt"),
        ...(needsPbjtCheck && { wajibDisampaikan: UNKNOWN_PBJT_LIMIT }),
      };
    }),
});

export default hitungPajak;
