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
  },
  {
    id: "TGS-32",
    title: "Siapkan PBJT Desember",
    detail: "Sisihkan sebelum 15 Januari 2027",
    reason: pbjt.reason,
    steps: pbjt.steps,
    amount: pbjt.amount,
  },
  {
    id: "TGS-33",
    title: "Lengkapi 3 transaksi",
    detail: "Tandai sebagai tunai",
    reason:
      "Ada 3 transaksi tanggal 18 Desember tanpa cara bayar. Jumlahnya cocok dengan uang tunai di laci hari itu.",
  },
];

export default agentTasks;
