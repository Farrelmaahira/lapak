"use client";

import IllustratedMessage from "@/components/molecules/illustrated-message";
import useResetPasswordForm from "../hooks/use-reset-password-form";
import AuthForm from "./auth-form";
import AuthHeading from "./auth-heading";
import NewPasswordFields from "./new-password-fields";
import TextLink from "./text-link";

interface ResetPasswordFormProps {
  token: string;
}

export default function ResetPasswordForm({ token }: ResetPasswordFormProps) {
  const { isDone, isPending, message, errors, onSubmit } = useResetPasswordForm(token);
  if (isDone) {
    return (
      <IllustratedMessage
        heading="h1"
        illustration="owner-selling"
        title="Password sudah diganti"
        description="Semua perangkat lain sudah dikeluarkan. Masuk lagi pakai password baru."
        action={<TextLink href="/login">Masuk</TextLink>}
      />
    );
  }
  return (
    <>
      <AuthHeading title="Buat password baru.">Ketik dua kali supaya tidak salah.</AuthHeading>
      <AuthForm label="Simpan" message={message} isPending={isPending} onSubmit={onSubmit}>
        <NewPasswordFields errors={errors} />
      </AuthForm>
    </>
  );
}
