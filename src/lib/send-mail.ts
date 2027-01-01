import { mkdir, writeFile } from "node:fs/promises";

interface Mail {
  to: string;
  subject: string;
  text: string;
}

export default async function sendMail(mail: Mail) {
  const { RESEND_API_KEY, MAIL_FROM, NODE_ENV } = process.env;
  if (!RESEND_API_KEY && NODE_ENV !== "production") {
    await mkdir(".mail", { recursive: true });
    await writeFile(
      `.mail/${Date.now()}.txt`,
      `${mail.to}\n${mail.subject}\n\n${mail.text}\n`,
    );
    return;
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from: MAIL_FROM, ...mail }),
  });
  if (!response.ok) throw new Error(`Email gagal dikirim (${response.status})`);
}
