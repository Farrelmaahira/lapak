import getBusiness from "@/features/business/server/business.service";
import getSptDraft from "@/features/tax/server/spt.service";
import getTaxMonths from "@/features/tax/server/tax-months.service";
import ApiError from "@/lib/api/api-error";
import formatMonth from "@/lib/format-month";
import findDecision from "../domain/find-decision";
import type { Proposal } from "../types";
import assertNoCorrection from "./assert-no-correction";
import buildSptTask from "./build-spt-task";
import getDecisions from "./decisions.service";
import saveTask from "./save-task";

export default async function proposeSpt(
  signal?: AbortSignal,
): Promise<Proposal> {
  await assertNoCorrection(signal);
  const [draft, business, months, decisions] = await Promise.all([
    getSptDraft(),
    getBusiness(),
    getTaxMonths(),
    getDecisions(),
  ]);
  const undecided = months.find(({ month, pphFinal }) => {
    const decision = findDecision(decisions, {
      kind: "tax",
      tax: "pphFinal",
      month,
    });
    return pphFinal > 0 && (!decision || decision.kind === "rejected");
  });
  if (undecided) {
    throw new ApiError(
      409,
      `PPh Final ${formatMonth(undecided.month)} belum disetujui pemilik`,
    );
  }
  if (!business.npwp)
    throw new ApiError(422, "NPWP belum diisi. Isi dulu di halaman Usahaku");
  return {
    message:
      "Draf SPT-nya sudah jadi. Periksa dulu sebelum kamu isi di Coretax.",
    tasks: [saveTask(buildSptTask(draft))],
  };
}
