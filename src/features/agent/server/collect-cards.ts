import type { StepResult } from "ai";
import type { FinanceReport } from "@/features/reports/types";
import type { RuleSource } from "@/features/tax/types";
import type { Proposal } from "../types";
import type tools from "./tools";

export interface Cards {
  proposals: Proposal[];
  reports: FinanceReport[];
  sources: RuleSource[];
}

export const NO_CARDS: Cards = { proposals: [], reports: [], sources: [] };

export default function collectCards(
  steps: StepResult<typeof tools>[],
  earlier = NO_CARDS,
): Cards {
  const cards = structuredClone(earlier);
  for (const result of steps.flatMap(({ toolResults }) => toolResults)) {
    if (result.dynamic) continue;
    if ("tasks" in result.output) cards.proposals.push(result.output);
    if (result.toolName === "buatLaporan") cards.reports.push(result.output);
    if (result.toolName === "bacaAturan") {
      for (const source of result.output.flatMap(({ sources }) => sources)) {
        if (!cards.sources.some(({ url }) => url === source.url))
          cards.sources.push(source);
      }
    }
  }
  return cards;
}
