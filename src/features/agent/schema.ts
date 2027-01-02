import { z } from "zod";
import cleanText from "@/lib/clean-text";
import parsedAmount from "@/lib/parsed-amount";
import textSchema from "@/lib/text-schema";

const amount = z
  .number("Nominal harus angka")
  .int("Tanpa koma")
  .positive("Nominal wajib diisi");
const MAX_REASON = 200;
const reason = textSchema("Alasan", 3, MAX_REASON);
const optionalReason = z
  .string()
  .transform(cleanText)
  .pipe(z.string().max(MAX_REASON, `Alasan maksimal ${MAX_REASON} karakter.`))
  .optional();

export const taskAmountSchema = z.object({
  amount: parsedAmount.pipe(amount),
  reason,
});

export const taskDecisionSchema = z.discriminatedUnion("kind", [
  z.strictObject({
    kind: z.literal("approved"),
    amount: z.number().int().nonnegative().optional(),
  }),
  z.strictObject({ kind: z.literal("rejected"), reason: optionalReason }),
  z.strictObject({ kind: z.literal("changed"), amount, reason }),
  z.strictObject({ kind: z.literal("pbjtStatus"), isPbjt: z.boolean() }),
]);

export type TaskDecision = z.output<typeof taskDecisionSchema>;

export const MAX_QUESTION_LENGTH = 500;

export const MAX_ATTACHMENTS = 3;
export const MAX_ATTACHMENT_BYTES = 3_000_000;
export const ATTACHMENTS_TOO_BIG = "Total lampiran paling besar 3 MB.";

const MAX_ATTACHMENT_CHARS = (MAX_ATTACHMENT_BYTES / 3) * 4;
export const MAX_CHAT_BODY_BYTES = MAX_ATTACHMENT_CHARS + 16 * 1024;
const SIGNATURES = { "image/jpeg": "/9j/", "application/pdf": "JVBERi" };

const attachmentSchema = z
  .strictObject({
    mediaType: z.enum(["image/jpeg", "application/pdf"]),
    data: z.string(),
  })
  .refine(
    ({ mediaType, data }) => data.startsWith(SIGNATURES[mediaType]),
    "File ini rusak atau bukan foto dan PDF.",
  );

export type ChatAttachmentInput = z.output<typeof attachmentSchema>;

export const attachmentsSchema = z
  .array(attachmentSchema)
  .max(MAX_ATTACHMENTS, `Paling banyak ${MAX_ATTACHMENTS} lampiran.`)
  .refine(
    (items) =>
      items.reduce((total, { data }) => total + data.length, 0) <=
      MAX_ATTACHMENT_CHARS,
    ATTACHMENTS_TOO_BIG,
  );

export const chatIdSchema = z.string().regex(/^[\w-]{1,64}$/);

export const MAX_CHAT_TITLE = 60;

export const chatTitleSchema = z.strictObject({
  title: textSchema("Nama obrolan", 1, MAX_CHAT_TITLE),
});

export const chatRequestSchema = z.strictObject({
  chatId: chatIdSchema,
  text: z
    .string()
    .transform((value) => value.normalize("NFKC").replace(/\p{Cf}/gu, ""))
    .pipe(textSchema("Pesan", 1, MAX_QUESTION_LENGTH)),
  attachments: attachmentsSchema.default([]),
});
