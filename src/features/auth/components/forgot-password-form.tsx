"use client";

import IllustratedMessage from "@/components/molecules/illustrated-message";
import TextField from "@/components/molecules/text-field";
import useForgotPasswordForm from "../hooks/use-forgot-password-form";
import AuthForm from "./auth-form";
import AuthHeading from "./auth-heading";
import TextLink from "./text-link";

export default function ForgotPasswordForm() {
  const { isSent, isPending, message, errors, onSubmit } = useForgotPasswordForm();
  if (isSent) {
    return (
      <IllustratedMessage
        heading="h1"
        illustration="reading"
        title="Cek email kamu"
        description="Kalau emailnya terdaftar, link sudah dikirim."
        action={<TextLink href="/login">Kembali ke halaman masuk</TextLink>}
      />
    );
  }
  return (
    <>
      <AuthHeading title="Lupa password?">
        Kami kirim link untuk membuat yang baru.
      </AuthHeading>
      <AuthForm label="Kirim link" message={message} isPending={isPending} onSubmit={onSubmit}>
        <TextField
          name="email"
          type="email"
          label="Email"
          placeholder="nama@email.com"
          autoComplete="email"
          errors={errors.email}
        />
      </AuthForm>
      <p className="mt-6 text-center">
        <TextLink href="/login">Kembali ke halaman masuk</TextLink>
      </p>
    </>
  );
}
