import { expect, it } from "vitest";
import authErrorMessage from "./auth-error-message";
import {
  backupCodeSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  totpSchema,
} from "./schema";
import { changePasswordSchema, currentPasswordSchema } from "./password-schema";

const account = {
  name: "  Sari   O’Neil ",
  email: " Sari@Contoh.TEST ",
  password: " rahasia1 ",
  passwordConfirmation: " rahasia1 ",
  acceptedTerms: "true",
};
const isValid = (change: object) => registerSchema.safeParse({ ...account, ...change }).success;

it("menerjemahkan galat masuk", () => {
  const code = "INVALID_EMAIL_OR_PASSWORD";
  expect(authErrorMessage({ status: 401, code })).toBe("Email atau password salah.");
  expect(authErrorMessage({ status: 429 })).toMatch(/Terlalu banyak/);
  expect(authErrorMessage({ status: 500 })).toMatch(/Server/);
});

it("merapikan nama dan email tanpa menyentuh password", () => {
  expect(registerSchema.parse(account)).toMatchObject({
    name: "Sari O'Neil",
    email: "sari@contoh.test",
    password: " rahasia1 ",
    acceptedTerms: true,
  });
});

it("menolak pendaftaran yang melanggar aturan", () => {
  expect(isValid({})).toBe(true);
  expect(isValid({ role: "admin" })).toBe(false);
  expect(isValid({ name: "Sari <b>" })).toBe(false);
  expect(isValid({ passwordConfirmation: "lain12345" })).toBe(false);
  expect(isValid({ acceptedTerms: undefined })).toBe(false);
  for (const password of ["hurufsaja", "12345678", "a1", `a1${"x".repeat(71)}`]) {
    expect(isValid({ password, passwordConfirmation: password })).toBe(false);
  }
});

it("ingat saya hanya aktif kalau true", () => {
  const login = { email: "a@b.test", password: "x" };
  expect(loginSchema.parse(login).rememberMe).toBe(false);
  expect(loginSchema.parse({ ...login, rememberMe: "ya" }).rememberMe).toBe(false);
  expect(loginSchema.parse({ ...login, rememberMe: true }).rememberMe).toBe(true);
});

it("kode 2FA dirapikan dan tidak bisa membawa trustDevice", () => {
  expect(totpSchema.parse({ code: "123 456" }).code).toBe("123456");
  expect(totpSchema.safeParse({ code: "12345" }).success).toBe(false);
  for (const schema of [totpSchema, backupCodeSchema]) {
    const code = schema === totpSchema ? "123456" : "aB3dE-fG7hJ";
    expect(schema.safeParse({ code }).success).toBe(true);
    expect(schema.safeParse({ code, trustDevice: true }).success).toBe(false);
  }
});

it("reset password butuh kode cadangan dan password yang kuat", () => {
  const body = {
    email: "a@b.test",
    code: "aB3dE-fG7hJ",
    password: "rahasia1",
    passwordConfirmation: "rahasia1",
  };
  const isResetValid = (change: object) =>
    resetPasswordSchema.safeParse({ ...body, ...change }).success;
  expect(isResetValid({})).toBe(true);
  expect(isResetValid({ code: "" })).toBe(false);
  expect(isResetValid({ passwordConfirmation: "lain1234" })).toBe(false);
  const weak = { password: "lemah", passwordConfirmation: "lemah" };
  expect(isResetValid(weak)).toBe(false);
});

it("ganti password wajib mengeluarkan perangkat lain dan menolak field asing", () => {
  const body = { currentPassword: "lama1234", newPassword: "baru1234", revokeOtherSessions: true };
  expect(changePasswordSchema.safeParse(body).success).toBe(true);
  for (const change of [{ revokeOtherSessions: false }, { newPassword: "lemah" }, { userId: "x" }])
    expect(changePasswordSchema.safeParse({ ...body, ...change }).success).toBe(false);
  expect(currentPasswordSchema.safeParse({ password: "x", method: "otp" }).success).toBe(false);
});
