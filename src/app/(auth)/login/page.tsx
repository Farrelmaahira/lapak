import type { Metadata } from "next";
import LoginForm from "@/features/auth/components/login-form";

export const metadata: Metadata = { title: "Masuk", description: "Masuk ke akun LAPAK" };

export default function LoginPage() {
  return <LoginForm />;
}
