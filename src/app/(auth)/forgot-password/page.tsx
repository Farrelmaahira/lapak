import type { Metadata } from "next";
import ResetPasswordForm from "@/features/auth/components/reset-password-form";

export const metadata: Metadata = { title: "Lupa password" };

export default function ForgotPasswordPage() {
  return <ResetPasswordForm />;
}
