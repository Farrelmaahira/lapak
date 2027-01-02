import type { RuleSource } from "../types";

const BPK = "https://peraturan.bpk.go.id";
const DJP = "https://www.pajak.go.id/id";
const CORETAX = "https://pajak.go.id/id/coretaxpedia";

const sources = {
  pp20: {
    title: "PP 20/2026",
    url: `${BPK}/Details/349415/pp-no-20-tahun-2026`,
  },
  pp55: {
    title: "PP 55/2022",
    url: `${BPK}/Details/233488/pp-no-55-tahun-2022`,
  },
  faqPp20: {
    title: "Tanya jawab DJP soal PP 20/2026",
    url: `${DJP}/edukasi-pajak/sumber-belajar-pajak/faq-pp-nomor-20-tahun-2026-penyesuaian-pengaturan-di-bidang-pajak-penghasilan-20261020`,
  },
  pmk164: {
    title: "PMK 164/2023",
    url: `${BPK}/Details/286921/pmk-no-164-tahun-2023`,
  },
  pmk81: {
    title: "PMK 81/2024",
    url: `${BPK}/Details/306614/pmk-no-81-tahun-2024`,
  },
  pmk111: {
    title: "PMK 111/2025",
    url: `${BPK}/Details/342346/pmk-no-111-tahun-2025`,
  },
  pmk70: {
    title: "PMK 70/2022",
    url: `${BPK}/Details/215547/pmk-no-70pmk032022`,
  },
  pmk168: {
    title: "PMK 168/2023",
    url: `${BPK}/Details/286951/pmk-no-168-tahun-2023`,
  },
  pp58: {
    title: "PP 58/2023",
    url: `${BPK}/Download/332609/PP%20Nomor%2058%20Tahun%202023.pdf`,
  },
  pp35: {
    title: "PP 35/2023",
    url: `${BPK}/Download/308745/PP%20Nomor%2035%20Tahun%202023.pdf`,
  },
  perdaBandung: {
    title: "Perda Kota Bandung 1/2024",
    url: `${BPK}/Download/342679/Perda%20Kt.%20Bdg%201%202024%20PDRD.pdf`,
  },
  uuKup: {
    title: "UU 28/2007",
    url: `${BPK}/Details/39916/uu-no-28-tahun-2007`,
  },
  tarifBunga: {
    title: "Tarif bunga Kemenkeu",
    url: "https://fiskal.kemenkeu.go.id/informasi-publik/kmk-tarif-bunga",
  },
  pmk71: {
    title: "Pengurangan sanksi PMK 71/2026",
    url: `${DJP}/tentang-pajak/pengurangan-sanksi-administratif`,
  },
  marketplace: {
    title: "Siaran pers DJP 1 Oktober 2026",
    url: `${DJP}/siaran-pers/pemungutan-pph-pasal-22-melalui-marketplace-mulai-dilaksanakan-1-oktober-2026`,
  },
  akun: {
    title: "Panduan aktivasi Coretax",
    url: `${CORETAX}/akses-coretax-bagi-bukan-user-djp-online`,
  },
  npwp: {
    title: "Panduan daftar NPWP",
    url: `${CORETAX}/pendaftaran-wp-orang-pribadi`,
  },
  otorisasi: {
    title: "Panduan kode otorisasi",
    url: `${CORETAX}/bagaimana-mendapat-kode-otorisasi`,
  },
  billing: {
    title: "Panduan kode billing",
    url: `${CORETAX}/buat-kode-billing-mandiri`,
  },
  lapor: {
    title: "Panduan lapor SPT Tahunan",
    url: `${CORETAX}/lapor-spt-tahunan-orang-pribadi`,
  },
} satisfies Record<string, RuleSource>;

export default sources;
