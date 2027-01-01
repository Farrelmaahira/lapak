"use client";

import CheckField from "@/components/molecules/check-field";
import IllustratedMessage from "@/components/molecules/illustrated-message";
import TextField from "@/components/molecules/text-field";
import useLoginForm from "../hooks/use-login-form";
import AuthForm from "./auth-form";
import AuthHeading from "./auth-heading";
import PasswordField from "./password-field";
import TextLink from "./text-link";

export default function LoginForm() {
  const { isUnverified, isPending, message, errors, onSubmit } = useLoginForm();
  if (isUnverified) {
    return (
      <IllustratedMessage
        heading="h1"
        illustration="running"
        title="Cek email kamu"
        description="Akunmu belum aktif. Link verifikasi baru sudah kami kirim."
      />
    );
  }
  return (
    <>
      <AuthHeading title="Selamat datang kembali.">
        Belum punya akun? <TextLink href="/register">Daftar</TextLink>
      </AuthHeading>
      <AuthForm label="Masuk" message={message} isPending={isPending} onSubmit={onSubmit}>
        <TextField
          name="email"
          type="email"
          label="Email"
          placeholder="nama@email.com"
          autoComplete="email"
          maxLength={254}
          errors={errors.email}
        />
        <PasswordField autoComplete="current-password" errors={errors.password} />
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <CheckField name="rememberMe" label="Ingat saya" />
          <TextLink href="/forgot-password">Lupa password?</TextLink>
        </div>
      </AuthForm>
    </>
  );
}
