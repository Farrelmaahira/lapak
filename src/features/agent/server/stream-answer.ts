import { createUIMessageStream, createUIMessageStreamResponse } from "ai";
import type { ChatAttachmentInput } from "../schema";
import type { BendaharaMessage } from "../types";
import agentErrorMessage from "./agent-error-message";
import answer from "./answer";
import type { Cards } from "./collect-cards";
import getHistory from "./get-history";
import readAttachments from "./read-attachments";
import saveTurn from "./save-turn";

interface ChatRequest {
  userId: string;
  chatId: string;
  text: string;
  attachments: ChatAttachmentInput[];
  signal: AbortSignal;
}

const toParts = ({ proposals, reports, sources }: Cards) => [
  ...proposals.map((data) => ({ type: "data-proposal" as const, data })),
  ...reports.map((data) => ({ type: "data-report" as const, data })),
  ...(sources.length > 0
    ? [{ type: "data-sources" as const, data: sources }]
    : []),
];

export default function streamAnswer({
  userId,
  chatId,
  text,
  attachments,
  signal,
}: ChatRequest) {
  const stream = createUIMessageStream<BendaharaMessage>({
    execute: async ({ writer }) => {
      const tools = new Set<string>();
      const onActivity = (label: string) =>
        writer.write({
          type: "data-activity",
          id: "activity",
          data: { label, tools: [...tools] },
        });
      if (attachments.length > 0) {
        tools.add("Membaca lampiranmu");
        onActivity("Membaca lampiranmu");
      }
      const attachment =
        attachments.length > 0
          ? await readAttachments(attachments, signal)
          : undefined;
      onActivity("Memahami pertanyaanmu");

      const reply = await answer({
        text,
        attachment,
        history: await getHistory(userId, chatId),
        signal,
        onActivity,
        onTool: (label) => {
          tools.add(label);
          onActivity("Memikirkan langkah berikutnya");
        },
      });

      writer.write({ type: "text-start", id: "answer" });
      writer.write({ type: "text-delta", id: "answer", delta: reply.text });
      writer.write({ type: "text-end", id: "answer" });
      const cards = toParts(reply);
      for (const card of cards) writer.write(card);

      await saveTurn(userId, chatId, {
        question: text,
        attachment,
        answer: reply.text,
        isVerified: reply.isVerified,
        parts: [
          { type: "data-activity", data: { label: "", tools: [...tools] } },
          { type: "text", text: reply.text },
          ...cards,
        ],
      }).catch((error: unknown) => {
        console.error("Obrolan gagal disimpan:", error);
      });
    },
    onError: (error) =>
      JSON.stringify({ error: { message: agentErrorMessage(error) } }),
  });
  return createUIMessageStreamResponse({ stream });
}
