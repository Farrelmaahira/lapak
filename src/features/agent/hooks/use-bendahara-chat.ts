import { Chat, useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type FileUIPart, isFileUIPart } from "ai";
import { useRouter } from "next/navigation";
import { useState } from "react";
import ApiError from "@/lib/api/api-error";
import readError from "@/lib/api/read-error";
import chatErrorMessage from "../chat-error-message";
import describeActivity from "../describe-activity";
import toAttachment from "../to-attachment";
import type { BendaharaMessage, SavedChat } from "../types";
import useDecisions from "./use-decisions";

const transport = new DefaultChatTransport<BendaharaMessage>({
  api: "/api/agent",
  fetch: async (input, init) => {
    const response = await fetch(input, init);
    if (!response.ok) throw await readError(response);
    return response;
  },
  prepareSendMessagesRequest: ({ id, messages }) => {
    const parts = messages.at(-1)?.parts ?? [];
    const question = parts.find((part) => part.type === "text");
    const attachments = parts.filter(isFileUIPart).map(toAttachment);
    return { body: { chatId: id, text: question?.text, attachments } };
  },
});

export default function useBendaharaChat(saved?: SavedChat) {
  const router = useRouter();
  const { decisions } = useDecisions();
  const create = (from?: SavedChat) =>
    new Chat<BendaharaMessage>({
      id: from?.id,
      messages: from?.messages,
      transport,
      onFinish: () => router.refresh(),
    });
  const [chat, setChat] = useState(() => create(saved));
  const { messages, sendMessage, regenerate, stop, status, error } = useChat({
    chat,
  });
  const isBusy = status === "submitted" || status === "streaming";

  return {
    messages,
    isBusy,
    activity: isBusy ? describeActivity(messages.at(-1)) : null,
    errorMessage: error ? chatErrorMessage(error) : null,
    needsLogin: error instanceof ApiError && error.status === 401,
    decisions: { ...saved?.decisions, ...decisions },
    send: (text: string, files?: FileUIPart[]) =>
      void sendMessage({ text, files }),
    retry: () => void regenerate(),
    stop: () => void stop(),
    startNew: () => setChat(create()),
  };
}
