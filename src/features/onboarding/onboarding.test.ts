import { expect, it } from "vitest";
import { z } from "zod";
import getSteps from "./get-steps";
import { onboardingSchema } from "./schema";

const personal = {
  name: " Kedai \u0007  Senja ",
  fnbType: "Kafe",
  legalForm: "Perorangan",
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
const company = {
  ...personal,
  legalForm: "PT",
  hasEmployees: "Ya",
  employeeCount: "12",
  deedNumber: " 12/a ",
  deedDate: "2020-02-29",
  notaryName: "Budi Santoso",
  decreeNumber: "ahu-1",
  decreeDate: "2020-03-01",
};
const errorsOf = (body: object) => {
  const { error } = onboardingSchema.safeParse(body);
  return error ? Object.keys(z.flattenError(error).fieldErrors) : [];
};

it("membersihkan isian dan membuang legalitas usaha perorangan", () => {
  const result = onboardingSchema.parse({ ...personal, deedNumber: "sisa", deedDate: "asal" });
  expect(result).toMatchObject({
    name: "Kedai Senja",
    address: "Jl. Braga No. 1",
    nib: "1234567890123",
    npwp: "1234567890123456",
    hasEmployees: false,
    employeeCount: null,
  });
  expect(result.deedNumber).toBeUndefined();
  expect(result.deedDate).toBeUndefined();
});

it("badan usaha wajib melengkapi legalitas", () => {
  expect(onboardingSchema.parse(company)).toMatchObject({ employeeCount: 12, deedNumber: "12/A" });
  expect(errorsOf({ ...company, notaryName: undefined })).toEqual(["notaryName"]);
  expect(errorsOf({ ...company, decreeDate: "2020-01-01" })).toEqual(["decreeDate"]);
  expect(errorsOf({ ...company, deedDate: "2999-01-01" })).toContain("deedDate");
  expect(errorsOf({ ...company, deedDate: "2021-02-29" })).toContain("deedDate");
});

it("menolak isian di luar aturan", () => {
  expect(errorsOf({ ...personal, nib: "123" })).toEqual(["nib"]);
  expect(errorsOf({ ...personal, fnbType: "Bengkel" })).toEqual(["fnbType"]);
  expect(errorsOf({ ...company, employeeCount: "1.5" })).toEqual(["employeeCount"]);
  expect(errorsOf({ ...company, employeeCount: "10001" })).toEqual(["employeeCount"]);
  expect(onboardingSchema.safeParse({ ...personal, isAdmin: true }).success).toBe(false);
});

it("langkah legalitas hanya untuk badan usaha", () => {
  expect(getSteps({ legalForm: "Perorangan" })).toHaveLength(4);
  expect(getSteps({ legalForm: "PT" })).toHaveLength(6);
});
