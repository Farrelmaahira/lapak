import type { UIMessage } from "ai";
import type { DetailItem } from "@/components/molecules/detail-list";
import type { FinanceReport } from "@/features/reports/types";
import type { RuleSource } from "@/features/tax/types";
import type { Month } from "@/lib/months";

export type TaxKind = "pphFinal" | "pbjt";

export type TaskAction =
  | { kind: "duplicate"; saleId: string }
  | { kind: "pbjtStatus"; productId: string; isPbjt: boolean }
  | { kind: "tax"; tax: TaxKind; month: Month }
  | { kind: "spt"; year: number };

export interface AgentTask {
  id: string;
  title: string;
  detail: string;
  reason: string;
  steps?: DetailItem[];
  amount?: number;
  action?: TaskAction;
}

export type TaskDraft = Omit<AgentTask, "id">;

export type DecisionKind = "approved" | "changed" | "rejected";

export interface Decision {
  id: string;
  title: string;
  kind: DecisionKind;
  by: string;
  at: string;
  note: string;
  amount?: number;
  action?: TaskAction;
}

export interface Proposal {
  message: string;
  tasks: AgentTask[];
}

export interface Activity {
  label: string;
  tools: string[];
}

export interface ChatTurn {
  question: string;
  attachment?: string;
  answer: string;
}

export type BendaharaMessage = UIMessage<
  never,
  {
    activity: Activity;
    proposal: Proposal;
    report: FinanceReport;
    sources: RuleSource[];
  }
>;

export interface SavedTurn extends ChatTurn {
  id: string;
  parts: BendaharaMessage["parts"];
  isVerified: boolean;
}

export interface ChatSummary {
  id: string;
  title: string;
  updatedAt: string;
}

export interface SavedChat {
  id: string;
  title?: string;
  messages: BendaharaMessage[];
  decisions: Record<string, DecisionKind>;
}
