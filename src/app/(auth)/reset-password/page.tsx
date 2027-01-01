import type { Metadata } from "next";
import { Suspense } from "react";
import ResetPasswordGate from "@/features/auth/components/reset-password-gate";

// Token ada di URL, jadi jangan ikut terkirim sebagai referrer.
export const metadata: Metadata = { title: "Password baru", referrer: "no-referrer" };

export default function ResetPasswordPage({ searchParams }: PageProps<"/reset-password">) {
  return (
    <Suspense>
      <ResetPasswordGate searchParams={searchParams} />
    </Suspense>
  );
}
