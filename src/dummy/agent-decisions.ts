import type { Decision } from "@/features/agent/types";

const decisions: Decision[] = [
  {
    id: "KEP-18",
    title: "Siapkan PBJT November",
    kind: "approved",
    by: "Sari Wulandari",
    at: "2026-12-08T09:12:00+07:00",
    note: "Rp 4.282.000",
  },
  {
    id: "KEP-17",
    title: "Tandai Tumbler Senja kena PBJT",
    kind: "rejected",
    by: "Sari Wulandari",
    at: "2026-12-02T14:30:00+07:00",
    note: "Tumbler bukan makanan atau minuman",
    action: { kind: "pbjtStatus", productId: "PRD-6", isPbjt: true },
  },
  {
    id: "KEP-16",
    title: "Siapkan PBJT Oktober",
    kind: "changed",
    by: "Dimas Pratama",
    at: "2026-11-09T10:05:00+07:00",
    note: "Dari Rp 4.150.000 jadi Rp 4.103.000",
  },
  {
    id: "KEP-15",
    title: "Gabungkan 2 transaksi dobel",
    kind: "approved",
    by: "Dimas Pratama",
    at: "2026-10-21T19:47:00+07:00",
    note: "TRX-0981 dan TRX-0982",
  },
];

export default decisions;
