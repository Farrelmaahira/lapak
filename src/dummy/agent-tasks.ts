import type { AgentTask } from "@/features/agent/types";
import taxBills from "./tax-bills";

const { pphFinal, pbjt } = taxBills;

const agentTasks: AgentTask[] = [
  {
    id: "TGS-31",
    title: "Siapkan PPh Final Desember",
    detail: "Sisihkan sebelum 15 Januari 2027",
    reason: pphFinal.reason,
    steps: pphFinal.steps,
    amount: pphFinal.amount,
    action: { kind: "tax", tax: "pphFinal", month: "Des" },
  },
  {
    id: "TGS-32",
    title: "Siapkan PBJT Desember",
    detail: "Sisihkan sebelum 15 Januari 2027",
    reason: pbjt.reason,
    steps: pbjt.steps,
    amount: pbjt.amount,
    action: { kind: "tax", tax: "pbjt", month: "Des" },
  },
  {
    id: "TGS-33",
    title: "Gabungkan 2 transaksi dobel",
    detail: "TRX-1245 dan TRX-1246",
    reason:
      "Isi, total, dan cara bayarnya sama persis, dan waktunya cuma beda 1 menit.",
    action: { kind: "duplicate", saleId: "TRX-1246" },
  },
];

export default agentTasks;
