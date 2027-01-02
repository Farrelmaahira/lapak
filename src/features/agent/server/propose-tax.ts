import deposits from "@/dummy/tax-deposits";
import getTaxMonths from "@/features/tax/server/tax-months.service";
import ApiError from "@/lib/api/api-error";
import formatMonth from "@/lib/format-month";
import { MONTHS, type Month } from "@/lib/months";
import findDecision from "../domain/find-decision";
import type { Proposal, TaskAction } from "../types";
import buildTaxTask from "./build-tax-task";
import getDecisions from "./decisions.service";
import saveTask from "./save-task";

const LANES = { pphFinal: "PPh Final", pbjt: "PBJT" } as const;

export default async function proposeTax(month: Month): Promise<Proposal> {
  const [months, decisions] = await Promise.all([
    getTaxMonths(),
    getDecisions(),
  ]);
  const tasks = (["pphFinal", "pbjt"] as const).flatMap((tax) => {
    const action: Extract<TaskAction, { kind: "tax" }> = {
      kind: "tax",
      tax,
      month,
    };
    const draft = buildTaxTask(action, months);
    const lane = deposits.find(({ label }) => label === LANES[tax]);
    const isPaid = lane?.cells[MONTHS.indexOf(month)] === "done";
    const decision = findDecision(decisions, action);
    const isSettled =
      decision?.kind === "changed" ||
      (decision?.kind === "approved" && decision.amount === draft.amount);
    return draft.amount === 0 || isPaid || isSettled ? [] : saveTask(draft);
  });
  if (tasks.length === 0) {
    throw new ApiError(
      409,
      `Pajak ${formatMonth(month)} tidak perlu disiapkan lagi: nol, sudah disetor, atau sudah diputuskan`,
    );
  }
  return {
    message: "Pajaknya sudah aku siapin. Cek angkanya, lalu kamu yang putusin.",
    tasks,
  };
}
