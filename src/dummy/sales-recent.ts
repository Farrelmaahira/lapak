import type { Sale } from "@/features/sales/schema";

const recentSales: Sale[] = [
  {
    id: "TRX-1247",
    time: "2026-12-31T20:42:00+07:00",
    items: "2 Kopi Susu Senja, 1 Roti Bakar",
    method: "QRIS",
    total: 64_000,
    isPbjt: true,
  },
  {
    id: "TRX-1246",
    time: "2026-12-31T20:15:00+07:00",
    items: "1 Tumbler Senja",
    method: "Transfer",
    total: 120_000,
    isPbjt: false,
  },
  {
    id: "TRX-1245",
    time: "2026-12-31T19:58:00+07:00",
    items: "3 Nasi Goreng, 3 Es Teh Leci",
    method: "Tunai",
    total: 144_000,
    isPbjt: true,
  },
  {
    id: "TRX-1244",
    time: "2026-12-31T19:20:00+07:00",
    items: "1 Americano, 1 Mie Goreng Telur",
    method: "QRIS",
    total: 42_000,
    isPbjt: true,
  },
  {
    id: "TRX-1243",
    time: "2026-12-31T18:47:00+07:00",
    items: "2 Biji Kopi 200 gr",
    method: "QRIS",
    total: 170_000,
    isPbjt: false,
  },
  {
    id: "TRX-1242",
    time: "2026-12-31T18:05:00+07:00",
    items: "4 Kopi Susu Senja",
    method: "Tunai",
    total: 88_000,
    isPbjt: true,
  },
];

export default recentSales;
