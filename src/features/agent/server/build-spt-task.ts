import type { SptDraft } from "@/features/tax/types";
import type { TaskDraft } from "../types";

export default function buildSptTask(draft: SptDraft): TaskDraft {
  const missing = draft.checks.filter(({ isComplete }) => !isComplete);
  return {
    title: `Periksa draf SPT ${draft.year}`,
    detail:
      missing.length > 0
        ? `Belum lengkap: ${missing.map(({ label }) => label).join(", ")}`
        : "Datanya sudah lengkap",
    reason: [
      "Draf ini merangkum omzet setahun dan PPh Final yang sudah kamu putuskan. Rincian per bulan ada di halaman SPT.",
      ...missing.map(({ label, detail }) => `${label}: ${detail}.`),
    ].join(" "),
    steps: draft.summary,
    action: { kind: "spt", year: draft.year },
  };
}
