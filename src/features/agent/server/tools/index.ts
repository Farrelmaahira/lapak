import ambilProfilUsaha from "./ambil-profil-usaha";
import bacaAturan from "./baca-aturan";
import buatLaporan from "./buat-laporan";
import buatTugas from "./buat-tugas";
import hitungPajak from "./hitung-pajak";
import periksaData from "./periksa-data";
import rekapOmzet from "./rekap-omzet";
import simulasiPajak from "./simulasi-pajak";
import susunDrafSpt from "./susun-draf-spt";

const tools = {
  ambilProfilUsaha,
  rekapOmzet,
  periksaData,
  hitungPajak,
  buatTugas,
  susunDrafSpt,
  bacaAturan,
  simulasiPajak,
  buatLaporan,
};

export const TOOL_LABELS: Record<keyof typeof tools, string> = {
  ambilProfilUsaha: "Membaca profil usahamu",
  rekapOmzet: "Merekap omzet",
  periksaData: "Memeriksa data jualan",
  hitungPajak: "Menghitung pajak",
  buatTugas: "Membuat usulan",
  susunDrafSpt: "Menyusun draf SPT",
  bacaAturan: "Membaca catatan aturan pajak",
  simulasiPajak: "Menghitung perkiraan pajak",
  buatLaporan: "Membuat laporan",
};

export default tools;
