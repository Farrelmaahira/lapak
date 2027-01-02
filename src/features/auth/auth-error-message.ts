export interface AuthError {
  status: number;
  code?: string;
}

const MESSAGES: Record<string, string> = {
  ACCOUNT_TEMPORARILY_LOCKED:
    "Terlalu banyak kode yang salah. Coba lagi 15 menit lagi.",
  INVALID_BACKUP_CODE: "Kode cadangan salah atau sudah dipakai.",
  INVALID_CODE: "Kodenya belum cocok. Pakai kode terbaru di aplikasi.",
  INVALID_EMAIL_OR_PASSWORD: "Email atau password salah.",
  INVALID_INPUT: "Ada isian yang belum benar.",
  INVALID_PASSWORD: "Password kamu salah.",
  INVALID_TWO_FACTOR_COOKIE: "Waktunya habis. Masuk lagi dari awal.",
  TOO_MANY_ATTEMPTS_REQUEST_NEW_CODE:
    "Terlalu banyak kode yang salah. Masuk lagi dari awal.",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL:
    "Email ini sudah terdaftar. Masuk saja, ya.",
};

export default function authErrorMessage({ status, code = "" }: AuthError) {
  if (status === 0) return "Koneksi terputus, coba lagi.";
  if (MESSAGES[code]) return MESSAGES[code];
  if (status === 429) return "Terlalu banyak percobaan. Coba lagi sebentar.";
  return "Server bermasalah, coba lagi.";
}
