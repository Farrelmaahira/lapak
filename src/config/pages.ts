import type { IconName } from "@/components/icons";

interface PageConfig {
  href: string;
  menu: string;
  title: string;
  description: string;
  icon: IconName;
}

const pages = {
  home: {
    href: "/dashboard",
    menu: "Beranda",
    title: "Halo, ini kabar usahamu",
    description: "Cek jualan hari ini dan hal yang perlu kamu putusin.",
    icon: "dashboard",
  },
  sales: {
    href: "/sales",
    menu: "Jualan",
    title: "Cuan yang masuk",
    description: "Semua transaksi dari kasir, kekumpul rapi.",
    icon: "money",
  },
  products: {
    href: "/products",
    menu: "Menu",
    title: "Daftar daganganmu",
    description: "Atur harga dan tandai mana yang kena PBJT.",
    icon: "product",
  },
  reports: {
    href: "/reports",
    menu: "Laporan",
    title: "Rapor usahamu",
    description: "Semua grafik di satu tempat, tinggal pilih yang mau dilihat.",
    icon: "report",
  },
  tax: {
    href: "/tax",
    menu: "Pajak",
    title: "Pajak, tanpa pusing",
    description: "Lihat berapa yang perlu disiapin dan dari mana angkanya.",
    icon: "tax",
  },
  spt: {
    href: "/spt",
    menu: "SPT",
    title: "Draf SPT",
    description: "Udah kami susunin, kamu tinggal periksa.",
    icon: "document",
  },
  ask: {
    href: "/ask",
    menu: "Bendahara",
    title: "Bingung? Tanya bendahara kamu aja",
    description: "Jawaban soal pajak yang nyambung sama usahamu.",
    icon: "chat",
  },
  history: {
    href: "/history",
    menu: "Riwayat",
    title: "Jejak keputusan",
    description: "Siapa setuju apa, dan kapan.",
    icon: "history",
  },
  business: {
    href: "/business",
    menu: "Usahaku",
    title: "Kenalan sama usahamu",
    description: "Lengkapi datanya biar hitungannya pas.",
    icon: "business",
  },
} satisfies Record<string, PageConfig>;

export type PageKey = keyof typeof pages;

export default pages as Record<PageKey, PageConfig>;
