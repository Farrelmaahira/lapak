import { z } from "zod";
import parsedAmount from "@/lib/parsed-amount";

const amount = z.number("Nominal harus angka").int("Tanpa koma").positive("Nominal wajib diisi");

export const taskAmountSchema = z.object({
  amount: parsedAmount.pipe(amount),
});

export const taskDecisionSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("approved") }),
  z.object({ kind: z.literal("rejected") }),
  z.object({ kind: z.literal("changed"), amount }),
]);

export type TaskDecision = z.output<typeof taskDecisionSchema>;
