import { z } from "zod";
import digitsSchema from "@/lib/digits-schema";
import pastDateSchema from "@/lib/past-date-schema";
import textSchema from "@/lib/text-schema";
import * as options from "./options";
import resolveEmployees from "./resolve-employees";

const identity = {
  name: textSchema("Nama usaha", 3, 100),
  fnbType: z.enum(options.FNB_TYPES, "Pilih jenis usahanya."),
  legalForm: z.enum(options.LEGAL_FORMS, "Pilih bentuk usahanya."),
};

const location = {
  provinceId: z.string("Pilih provinsinya.").regex(/^\d{2}$/, "Pilih provinsinya."),
  cityId: z.string("Pilih kotanya.").regex(/^\d{2}\.\d{2}$/, "Pilih kotanya."),
  address: textSchema("Alamat usaha", 5, 255),
};

const tax = {
  nib: digitsSchema("NIB", 13),
  npwp: digitsSchema("NPWP", 16),
  revenueRange: z.enum(options.REVENUE_RANGES, "Pilih perkiraan omzetnya."),
};

const team = {
  hasEmployees: z
    .enum(options.YES_NO, "Pilih ya atau tidak.")
    .transform((answer) => answer === "Ya"),
  employeeCount: z.unknown().optional(),
  pbjtStatus: z.enum(options.PBJT_STATUSES, "Pilih salah satu."),
};

const deed = {
  deedNumber: textSchema("Nomor akta", 1, 50).transform((value) => value.toUpperCase()),
  deedDate: pastDateSchema("Tanggal akta"),
  notaryName: textSchema("Nama notaris", 3, 100),
};

const decree = {
  decreeNumber: textSchema("Nomor SK", 1, 100).transform((value) => value.toUpperCase()),
  decreeDate: pastDateSchema("Tanggal SK"),
};

const isAfterDeed = (value: { deedDate: string; decreeDate: string }) =>
  value.decreeDate >= value.deedDate;
const afterDeed = { message: "Tanggal SK tidak boleh sebelum tanggal akta.", path: ["decreeDate"] };

export const stepSchemas = {
  identity: z.strictObject(identity),
  location: z.strictObject(location),
  tax: z.strictObject(tax),
  team: z.strictObject(team).transform(resolveEmployees),
  deed: z.strictObject(deed),
  decree: z.strictObject({ ...decree, deedDate: deed.deedDate }).refine(isAfterDeed, afterDeed),
};

const common = { ...identity, ...location, ...tax, ...team };
const dropped = z
  .unknown()
  .optional()
  .transform(() => undefined);

const personal = z.strictObject({
  ...common,
  legalForm: z.enum(options.PERSONAL_FORMS),
  deedNumber: dropped,
  deedDate: dropped,
  notaryName: dropped,
  decreeNumber: dropped,
  decreeDate: dropped,
});

const company = z
  .strictObject({ ...common, ...deed, ...decree, legalForm: z.enum(options.COMPANY_FORMS) })
  .refine(isAfterDeed, afterDeed);

export const onboardingSchema = z
  .discriminatedUnion("legalForm", [personal, company], "Pilih bentuk usahanya.")
  .transform(resolveEmployees);

export type OnboardingInput = z.output<typeof onboardingSchema>;
