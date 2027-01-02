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
});

export type Sale = z.infer<typeof saleSchema>;
