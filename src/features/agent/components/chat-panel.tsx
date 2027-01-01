"use client";

import IllustratedMessage from "@/components/molecules/illustrated-message";
import Button from "@/components/ui/button/button";
import Card from "@/components/ui/card/card";
import CardContent from "@/components/ui/card/card-content";
import MessageScroller from "@/components/ui/message-scroller/message-scroller";
import MessageScrollerButton from "@/components/ui/message-scroller/message-scroller-button";
import MessageScrollerContent from "@/components/ui/message-scroller/message-scroller-content";
import MessageScrollerProvider from "@/components/ui/message-scroller/message-scroller-provider";
import MessageScrollerViewport from "@/components/ui/message-scroller/message-scroller-viewport";
import useChat from "../hooks/use-chat";
import ChatBubble from "./chat-bubble";
import ChatInput from "./chat-input";

interface ChatPanelProps {
  answers: Record<string, string>;
}

export default function ChatPanel({ answers }: ChatPanelProps) {
  const { messages, send, suggestions } = useChat(answers);
  const isEmpty = messages.length === 0;
  return (
    <Card
      className={
        isEmpty
          ? "min-h-[calc(100svh-13rem)]"
          : "h-[calc(100svh-13rem)] min-h-96"
      }
    >
      <CardContent className="flex min-h-0 flex-1 flex-col gap-4">
        <MessageScrollerProvider>
          <MessageScroller className="flex-1">
            <MessageScrollerViewport>
              <MessageScrollerContent aria-live="polite">
                {isEmpty && (
                  <IllustratedMessage
                    illustration="laying"
                    title="Mau tanya apa?"
                    description="Pilih pertanyaan di bawah atau tulis sendiri soal pajak usahamu."
                  />
                )}
                {messages.map((message) => (
                  <ChatBubble key={message.id} message={message} />
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((question) => (
            <Button
              key={question}
              variant="outline"
              size="sm"
              onClick={() => send(question)}
            >
              {question}
            </Button>
          ))}
        </div>
        <ChatInput onSend={send} />
      </CardContent>
    </Card>
  );
}
