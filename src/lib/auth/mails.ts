import sendMail from "@/lib/send-mail";

interface LinkMail {
  user: { email: string };
  url: string;
}

const withCallback = (url: string, path: string) => {
  const link = new URL(url);
  link.searchParams.set("callbackURL", path);
  return link.href;
};

export const mailVerification = ({ user, url }: LinkMail) =>
  sendMail({
    to: user.email,
    subject: "Verifikasi email LAPAK kamu",
    text: `Buka link ini untuk mengaktifkan akun LAPAK. Berlaku 1 jam.\n\n${withCallback(url, "/onboarding")}\n\nKalau kamu tidak mendaftar, abaikan email ini.`,
  });

export const mailPasswordReset = ({ user, url }: LinkMail) =>
  sendMail({
    to: user.email,
    subject: "Atur ulang password LAPAK",
    text: `Buka link ini untuk membuat password baru. Berlaku 1 jam dan hanya bisa dipakai sekali.\n\n${withCallback(url, "/reset-password")}\n\nKalau kamu tidak meminta ini, abaikan saja.`,
  });

export const mailExistingAccount = ({ user }: Pick<LinkMail, "user">) =>
  sendMail({
    to: user.email,
    subject: "Email kamu sudah terdaftar di LAPAK",
    text: `Ada yang mencoba mendaftar LAPAK dengan email ini, padahal akunnya sudah ada.\n\nKalau itu kamu, masuk di ${process.env.BETTER_AUTH_URL}/login atau atur ulang password lewat ${process.env.BETTER_AUTH_URL}/forgot-password.`,
  });
