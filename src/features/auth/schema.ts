import { z } from "zod";
import textSchema from "@/lib/text-schema";

const email = z
  .string("Email wajib diisi.")
  .trim()
  .toLowerCase()
  .min(1, "Email wajib diisi.")
  .pipe(z.email("Email belum benar.").max(254, "Email maksimal 254 karakter."));

const newPassword = z
  .string("Password wajib diisi.")
  .min(8, "Password minimal 8 karakter.")
  .max(72, "Password maksimal 72 karakter.")
  .regex(/\p{L}/u, "Password harus ada hurufnya.")
  .regex(/\d/, "Password harus ada angkanya.");

const isTrue = z
  .unknown()
  .optional()
  .transform((value) => value === true || value === "true");

const samePassword = {
  message: "Konfirmasi password belum sama.",
  path: ["passwordConfirmation"],
};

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
  password: z
    .string("Password wajib diisi.")
    .min(1, "Password wajib diisi.")
    .max(72, "Password maksimal 72 karakter."),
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

export const forgotPasswordSchema = z.strictObject({ email });

/** Konfirmasi hanya dicek di form. Server menerima `newPassword` dan token dari link. */
export const newPasswordFormSchema = z
  .strictObject({ password: newPassword, passwordConfirmation: z.string("Ulangi password kamu.") })
  .refine((value) => value.password === value.passwordConfirmation, samePassword);

export const resetPasswordSchema = z.strictObject({
  newPassword,
  token: z.string().min(1).max(200),
});
