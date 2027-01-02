import { z } from "zod";
import digitsSchema from "@/lib/digits-schema";
import textSchema from "@/lib/text-schema";
import { currentPassword, newPassword, samePassword } from "./password-schema";

const email = z
  .string("Email wajib diisi.")
  .trim()
  .toLowerCase()
  .min(1, "Email wajib diisi.")
  .pipe(z.email("Email belum benar.").max(254, "Email maksimal 254 karakter."));

const isTrue = z
  .unknown()
  .optional()
  .transform((value) => value === true || value === "true");

const name = textSchema("Nama lengkap", 3, 100).pipe(
  z
    .string()
    .transform((value) => value.replace(/[’‘]/g, "'"))
    .pipe(z.string().regex(/^[\p{L}\p{M} .,'-]+$/u, "Nama hanya boleh huruf dan tanda . , ' -")),
);

const registerFields = z.strictObject({
  name,
  email,
  password: newPassword,
  passwordConfirmation: z.string("Ulangi password kamu."),
  acceptedTerms: isTrue.refine(Boolean, "Setujui dulu syarat dan kebijakan privasinya."),
});

export const loginSchema = z.strictObject({
  email,
  password: currentPassword,
  rememberMe: isTrue,
});

export const identityStepSchema = registerFields.pick({ name: true, email: true });

export const passwordStepSchema = registerFields
  .omit({ name: true, email: true })
  .refine((value) => value.password === value.passwordConfirmation, samePassword);

export const registerSchema = registerFields.refine(
  (value) => value.password === value.passwordConfirmation,
  samePassword,
);

export const totpSchema = z.strictObject({ code: digitsSchema("Kode", 6) });

const backupCode = z
  .string("Kode cadangan wajib diisi.")
  .trim()
  .regex(/^[a-zA-Z0-9]{5}-[a-zA-Z0-9]{5}$/, "Contoh kode cadangan: aB3dE-fG7hJ.");

export const backupCodeSchema = z.strictObject({ code: backupCode });

export const resetPasswordSchema = z
  .strictObject({
    email,
    code: backupCode,
    password: newPassword,
    passwordConfirmation: z.string("Ulangi password kamu."),
  })
  .refine(
    (value) => value.password === value.passwordConfirmation,
    samePassword,
  );

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
