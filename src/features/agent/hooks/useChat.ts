import { useState } from "react";
import type { ChatMessage } from "../types";

const FALLBACK =
  "Agen belum tersambung, jadi aku baru bisa jawab pertanyaan contoh di bawah.";

export default function useChat(answers: Record<string, string>) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "hello",
      from: "agent",
      text: "Halo! Mau tanya apa soal pajak usahamu?",
    },
  ]);

  const send = (text: string) =>
    setMessages((current) => [
      ...current,
      { id: crypto.randomUUID(), from: "user", text },
      {
        id: crypto.randomUUID(),
        from: "agent",
        text: answers[text] ?? FALLBACK,
      },
    ]);

  return { messages, send, suggestions: Object.keys(answers) };
}
