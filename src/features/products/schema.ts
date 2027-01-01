import { z } from "zod";
import parsedAmount from "@/lib/parsed-amount";

export const productInputSchema = z.object({
  name: z.string().trim().min(1, "Nama wajib diisi").max(80, "Nama maksimal 80 huruf"),
  price: z
    .number("Harga harus angka")
    .int("Harga tanpa koma")
    .positive("Harga wajib diisi")
    .max(1_000_000_000, "Harga maksimal Rp 1 miliar"),
  isPbjt: z.boolean(),
});

export const productFormSchema = productInputSchema.extend({
  price: parsedAmount.pipe(productInputSchema.shape.price),
  isPbjt: z
    .literal("on")
    .optional()
    .transform((value) => value === "on"),
});

export type ProductInput = z.output<typeof productInputSchema>;

export interface Product extends ProductInput {
  id: string;
  revenue: number;
  previousRevenue: number;
}
