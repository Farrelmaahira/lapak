import { expect, it } from "vitest";
import { z } from "zod";
import { onboardingSchema } from "./schema";

const business = {
  name: " Kedai \u0007  Senja ",
  fnbType: "Kafe",
  provinceId: "32",
  cityId: "32.73",
  address: "Jl. Braga\nNo. 1",
  nib: "1234 5678.9012-3",
  npwp: "12.345.678.9-012.3456",
  revenueRange: "Sampai Rp 500 juta",
  hasEmployees: "Tidak",
  employeeCount: "99",
  pbjtStatus: "Belum tahu",
};
const errorsOf = (body: object) => {
  const { error } = onboardingSchema.safeParse(body);
  return error ? Object.keys(z.flattenError(error).fieldErrors) : [];
};

it("membersihkan isian dan mengosongkan jumlah karyawan", () => {
  expect(onboardingSchema.parse(business)).toMatchObject({
    name: "Kedai Senja",
    address: "Jl. Braga No. 1",
    nib: "1234567890123",
    npwp: "1234567890123456",
    hasEmployees: false,
    employeeCount: null,
  });
  const withTeam = { ...business, hasEmployees: "Ya", employeeCount: "12" };
  expect(onboardingSchema.parse(withTeam).employeeCount).toBe(12);
});

it("NPWP boleh kosong, tapi kalau diisi harus 16 digit", () => {
  expect(onboardingSchema.parse({ ...business, npwp: " " }).npwp).toBe("");
  expect(errorsOf({ ...business, npwp: "123" })).toEqual(["npwp"]);
  expect(errorsOf({ ...business, npwp: "12345678901234567" })).toEqual(["npwp"]);
  expect(errorsOf({ ...business, nib: "" })).toEqual(["nib"]);
});

it("menolak badan usaha", () => {
  for (const legalForm of ["CV", "Firma", "PT", "Koperasi"])
    expect(onboardingSchema.safeParse({ ...business, legalForm }).success).toBe(false);
});

it("menolak isian di luar aturan", () => {
  const withTeam = { ...business, hasEmployees: "Ya" };
  expect(errorsOf({ ...business, nib: "123" })).toEqual(["nib"]);
  expect(errorsOf({ ...business, fnbType: "Bengkel" })).toEqual(["fnbType"]);
  expect(errorsOf({ ...withTeam, employeeCount: "1.5" })).toEqual(["employeeCount"]);
  expect(errorsOf({ ...withTeam, employeeCount: "10001" })).toEqual(["employeeCount"]);
  expect(onboardingSchema.safeParse({ ...business, isAdmin: true }).success).toBe(false);
});
