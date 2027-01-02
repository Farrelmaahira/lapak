import { z } from "zod";

export const newPassword = z
  .string("Password wajib diisi.")
  .min(8, "Password minimal 8 karakter.")
  .max(72, "Password maksimal 72 karakter.")
  .regex(/\p{L}/u, "Password harus ada hurufnya.")
  .regex(/\d/, "Password harus ada angkanya.");

export const currentPassword = z
  .string("Password wajib diisi.")
  .min(1, "Password wajib diisi.")
  .max(72, "Password maksimal 72 karakter.");

export const samePassword = {
  message: "Konfirmasi password belum sama.",
  path: ["passwordConfirmation"],
};

export const currentPasswordSchema = z.strictObject({
  password: currentPassword,
});

export const changePasswordSchema = z.strictObject({
  currentPassword,
  newPassword,
  revokeOtherSessions: z.literal(true),
});

export const changePasswordFormSchema = z
  .strictObject({
    currentPassword,
    password: newPassword,
    passwordConfirmation: z.string("Ulangi password kamu."),
  })
  .refine(
    (value) => value.password === value.passwordConfirmation,
    samePassword,
  );
