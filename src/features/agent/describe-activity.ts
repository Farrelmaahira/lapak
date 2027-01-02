import type { BendaharaMessage } from "./types";

export default function describeActivity(
  message?: BendaharaMessage,
): string | null {
  const last = message?.role === "assistant" ? message.parts.at(-1) : undefined;
  if (last?.type === "data-activity") return last.data.label;
  return last ? null : "Memahami pertanyaanmu";
}
