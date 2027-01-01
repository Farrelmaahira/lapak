import type { DetailItem } from "@/components/molecules/detail-list";

export interface AgentTask {
  id: string;
  title: string;
  detail: string;
  reason: string;
  steps?: DetailItem[];
  amount?: number;
}

export type DecisionKind = "approved" | "changed" | "rejected";

export interface Decision {
  id: string;
  title: string;
  kind: DecisionKind;
  by: string;
  at: string;
  note: string;
}

export interface ChatMessage {
  id: string;
  from: "user" | "agent";
  text: string;
}
