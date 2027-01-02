import {
  chatRequestSchema,
  MAX_CHAT_BODY_BYTES,
} from "@/features/agent/schema";
import streamAnswer from "@/features/agent/server/stream-answer";
import ApiError from "@/lib/api/api-error";
import handle from "@/lib/api/handle";
import parseBody from "@/lib/api/parse-body";
import countAttempts from "@/lib/auth/count-attempts";
import requireUser from "@/lib/auth/require-user";

export const maxDuration = 60;

const TIMEOUT_MS = 50_000;
const MAX_PER_MINUTE = 10;

export const POST = handle(async (request) => {
  const { id } = await requireUser();
  const { chatId, text, attachments } = await parseBody(
    request,
    chatRequestSchema,
    MAX_CHAT_BODY_BYTES,
  );
  if ((await countAttempts(`chat|${id}`)) > MAX_PER_MINUTE) {
    throw new ApiError(429, "Pelan-pelan, ya. Tunggu sebentar lalu coba lagi");
  }
  const signal = AbortSignal.any([
    request.signal,
    AbortSignal.timeout(TIMEOUT_MS),
  ]);
  return streamAnswer({ userId: id, chatId, text, attachments, signal });
});
