"use client";

import Button from "@/components/ui/button/button";
import useBendahara from "../hooks/use-bendahara";
import { SIMPLER } from "../suggestions";
import ChatInput from "./chat-input";
import ChatMessages from "./chat-messages";

interface ChatThreadProps {
  suggestions: string[];
}

export default function ChatThread({ suggestions }: ChatThreadProps) {
  const { messages, errorMessage, send, stop, isBusy } = useBendahara();
  const hasAnswer = messages.at(-1)?.role === "assistant";
  return (
    <>
      <ChatMessages />
      {!errorMessage && (
        <div className="@container">
          <div
            key={String(hasAnswer)}
            className="-mx-1 flex scroll-fade-x scrollbar-none gap-2 overflow-x-auto p-1 @lg:flex-wrap"
          >
            {(hasAnswer ? [SIMPLER, ...suggestions] : suggestions).map(
              (text) => (
                <Button
                  key={text}
                  variant="outline"
                  size="sm"
                  disabled={isBusy}
                  onClick={() => send(text)}
                >
                  {text}
                </Button>
              ),
            )}
          </div>
        </div>
      )}
      <ChatInput isBusy={isBusy} onSend={send} onStop={stop} />
    </>
  );
}
