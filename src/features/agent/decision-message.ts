import type { ActionToastProps } from "@/components/molecules/action-toast";
import formatRupiah from "@/lib/format";
import type { TaskDecision } from "./schema";

export default function decisionMessage(
  decision: TaskDecision,
  task: string,
): ActionToastProps {
  switch (decision.kind) {
    case "approved":
      return {
        illustration: "dancing",
        title: "Tugas disetujui",
        description: `${task} sudah tercatat di Riwayat.`,
      };
    case "changed":
      return {
        illustration: "sitting-reading",
        title: "Nominal diubah dan disetujui",
        description: `${task} jadi ${formatRupiah(decision.amount)}.`,
      };
    case "pbjtStatus":
      return {
        illustration: "dancing",
        title: "Status PBJT disimpan",
        description: `Pilihanmu ${decision.isPbjt ? "kena" : "tidak kena"} PBJT sudah tercatat di Riwayat.`,
      };
    case "rejected":
      return {
        illustration: "strolling",
        title: "Tugas ditolak",
        description: `${task} tidak dilanjutkan dan tercatat di Riwayat.`,
      };
  }
}
