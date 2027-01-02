import { z } from "zod";
import digitsSchema from "@/lib/digits-schema";
import textSchema from "@/lib/text-schema";
import * as options from "./options";
import resolveEmployees from "./resolve-employees";

const identity = {
  name: textSchema("Nama usaha", 3, 100),
  fnbType: z.enum(options.FNB_TYPES, "Pilih jenis usahanya."),
};

const location = {
  provinceId: z
    .string("Pilih provinsinya.")
    .regex(/^\d{2}$/, "Pilih provinsinya."),
  cityId: z.string("Pilih kotanya.").regex(/^\d{2}\.\d{2}$/, "Pilih kotanya."),
  address: textSchema("Alamat usaha", 5, 255),
};

const tax = {
  nib: digitsSchema("NIB", 13),
  npwp: digitsSchema("NPWP", 16, { isOptional: true }),
  revenueRange: z.enum(options.REVENUE_RANGES, "Pilih perkiraan omzetnya."),
};

const team = {
  hasEmployees: z
    .enum(options.YES_NO, "Pilih ya atau tidak.")
    .transform((answer) => answer === "Ya"),
  employeeCount: z.unknown().optional(),
  pbjtStatus: z.enum(options.PBJT_STATUSES, "Pilih salah satu."),
};

export const stepSchemas = {
  identity: z.strictObject(identity),
  location: z.strictObject(location),
  tax: z.strictObject(tax),
  team: z.strictObject(team).transform(resolveEmployees),
};

export const onboardingSchema = z
  .strictObject({ ...identity, ...location, ...tax, ...team })
  .transform(resolveEmployees);

export type OnboardingInput = z.output<typeof onboardingSchema>;
