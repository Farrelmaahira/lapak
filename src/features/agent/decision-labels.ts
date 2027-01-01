import type { StatusTone } from "@/components/atoms/status-badge";
import type { DecisionKind } from "./types";

const decisionLabels: Record<DecisionKind, { label: string; tone: StatusTone }> = {
  approved: { label: "Disetujui", tone: "success" },
  changed: { label: "Diubah", tone: "warning" },
  rejected: { label: "Ditolak", tone: "neutral" },
};

export default decisionLabels;
