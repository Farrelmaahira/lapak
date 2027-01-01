import { expect, it } from "vitest";
import authErrorMessage from "./auth-error-message";
import { loginSchema, registerSchema, resetPasswordSchema } from "./schema";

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
  expect(resetPasswordSchema.safeParse({ newPassword: "lemah", token: "t" }).success).toBe(false);
});
