import type { WorkflowStep } from "../types";

const workflowSteps = {
  record: {
    title: "Catat jualan",
    copy: "Langsung masuk rekap.",
  },
  count: {
    title: "LAPAK ngitung",
    copy: "PBJT dan PPh Final, dari jualanmu.",
  },
  approve: {
    title: "Kamu setujui",
    copy: "Cek dulu, baru lanjut.",
  },
} satisfies Record<string, WorkflowStep>;

export default workflowSteps;
