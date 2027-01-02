import type { ModelMessage } from "ai";
import withAttachment from "../domain/with-attachment";
import type { ChatTurn } from "../types";

export default function buildMessages(
  history: ChatTurn[],
  text: string,
  attachment?: string,
): ModelMessage[] {
  return [
    ...history.flatMap((turn): ModelMessage[] => [
      {
        role: "user",
        content: withAttachment(turn.question, [turn.attachment]),
      },
      { role: "assistant", content: turn.answer },
    ]),
    { role: "user", content: withAttachment(text, [attachment]) },
  ];
}
