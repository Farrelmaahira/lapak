"use client";

import IllustratedMessage from "@/components/molecules/illustrated-message";
import TextField from "@/components/molecules/text-field";
import useResetPasswordForm from "../hooks/use-reset-password-form";
import AuthForm from "./auth-form";
import AuthHeading from "./auth-heading";
import BackupCodeField from "./backup-code-field";
import NewPasswordFields from "./new-password-fields";
import TextLink from "./text-link";

export default function ResetPasswordForm() {
  const { isDone, isPending, message, errors, onSubmit } =
    useResetPasswordForm();
  if (isDone) {
    return (
      <IllustratedMessage
        heading="h1"
        illustration="dancing"
        title="Password sudah diganti"
        description="Semua perangkat sudah dikeluarkan. Masuk lagi pakai password baru."
        action={<TextLink href="/login">Masuk</TextLink>}
      />
    );
  }
  return (
    <>
      <AuthHeading title="Lupa password?">
        Pakai satu kode cadangan untuk membuat yang baru. Akun tanpa kode
        cadangan belum bisa memakai halaman ini.
      </AuthHeading>
      <AuthForm
        label="Simpan"
        message={message}
        isPending={isPending}
        onSubmit={onSubmit}
      >
        <TextField
          name="email"
          type="email"
          label="Email"
          placeholder="nama@email.com"
          autoComplete="email"
          maxLength={254}
          errors={errors.email}
        />
        <BackupCodeField errors={errors.code} />
        <NewPasswordFields errors={errors} />
      </AuthForm>
      <p className="mt-6 text-center">
        <TextLink href="/login">Kembali ke halaman masuk</TextLink>
      </p>
    </>
  );
}
