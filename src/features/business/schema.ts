import { z } from "zod";
import { identityStepSchema } from "@/features/auth/schema";
import { stepSchemas } from "@/features/onboarding/schema";

const { name, fnbType } = stepSchemas.identity.shape;
const { provinceId, cityId } = stepSchemas.location.shape;

export const businessInputSchema = z.strictObject({
  name,
  owner: identityStepSchema.shape.name,
  type: fnbType,
  provinceId,
  cityId,
  npwp: stepSchemas.tax.shape.npwp,
  pbjtRate: z.number("Tarif harus angka").min(0, "Minimal 0").max(100, "Maksimal 100"),
});

export const businessFormSchema = businessInputSchema.extend({
  pbjtRate: z
    .string()
    .min(1, "Tarif wajib diisi")
    .pipe(z.coerce.number("Tarif harus angka"))
    .pipe(businessInputSchema.shape.pbjtRate),
});

export type BusinessInput = z.output<typeof businessInputSchema>;
