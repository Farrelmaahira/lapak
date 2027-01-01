export interface AuthError {
  status: number;
  code?: string;
}

const MESSAGES: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "Email atau password salah.",
  INVALID_INPUT: "Ada isian yang belum benar.",
  INVALID_TOKEN: "Link ini sudah tidak berlaku. Minta link baru.",
};

export default function authErrorMessage({ status, code = "" }: AuthError) {
  if (status === 0) return "Koneksi terputus, coba lagi.";
  if (status === 429) return "Terlalu banyak percobaan. Coba lagi sebentar.";
  return MESSAGES[code] ?? "Server bermasalah, coba lagi.";
}
