import { z } from "zod";

export const PAYMENT_METHODS = ["QRIS", "Tunai", "Transfer"] as const;

export const saleSchema = z.object({
  id: z.string(),
  time: z.iso.datetime({ offset: true }),
  items: z.string().min(1),
  method: z.enum(PAYMENT_METHODS),
  total: z.number().int().nonnegative(),
  isPbjt: z.boolean(),
  isDuplicate: z.boolean().optional(),
  /** Jamnya tidak diketahui, misalnya dari file impor. */
  isDateOnly: z.boolean().optional(),
  lines: z.array(z.object({ productId: z.string(), total: z.number() })).optional(),
});

export const saleInputSchema = z.strictObject({
  method: z.enum(PAYMENT_METHODS, "Pilih cara bayarnya dulu"),
  items: z
    .array(
      z.strictObject({
        productId: z.string(),
        qty: z
          .number("Jumlah harus angka")
          .int("Jumlah harus bulat")
          .min(1, "Jumlah minimal 1")
          .max(1_000, "Jumlah maksimal 1.000"),
      }),
    )
    .min(1, "Keranjang masih kosong"),
});

export type Sale = z.infer<typeof saleSchema>;
export type SaleInput = z.infer<typeof saleInputSchema>;
