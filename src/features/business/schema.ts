import { z } from "zod";

export const BUSINESS_TYPES = ["Kafe", "Warung makan", "Katering", "Toko"] as const;

export const businessInputSchema = z.object({
  name: z.string().trim().min(1, "Nama usaha wajib diisi"),
  owner: z.string().trim().min(1, "Nama pemilik wajib diisi"),
  type: z.enum(BUSINESS_TYPES, "Pilih jenis usaha"),
  city: z.string().trim().min(1, "Kota wajib diisi"),
  npwp: z
    .string()
    .trim()
    .regex(/^(\d{15,16})?$/, "NPWP berisi 15 atau 16 angka, tanpa titik"),
  pbjtRate: z.number("Tarif harus angka").min(0, "Minimal 0").max(100, "Maksimal 100"),
});

export const businessFormSchema = businessInputSchema.extend({
  pbjtRate: z
    .string()
    .min(1, "Tarif wajib diisi")
    .pipe(z.coerce.number("Tarif harus angka"))
    .pipe(businessInputSchema.shape.pbjtRate),
});

export type Business = z.output<typeof businessInputSchema>;
