import IllustratedMessage from "@/components/molecules/illustrated-message";
import MessageScroller from "@/components/ui/message-scroller/message-scroller";
import MessageScrollerButton from "@/components/ui/message-scroller/message-scroller-button";
import MessageScrollerContent from "@/components/ui/message-scroller/message-scroller-content";
import MessageScrollerProvider from "@/components/ui/message-scroller/message-scroller-provider";
import MessageScrollerViewport from "@/components/ui/message-scroller/message-scroller-viewport";
import useBendahara from "../hooks/use-bendahara";
import ChatMessage from "./chat-message";
import ChatStatus from "./chat-status";

export default function ChatMessages() {
  const { messages, isBusy } = useBendahara();
  if (messages.length === 0) {
    return (
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
        <IllustratedMessage
          illustration="laying"
          title="Mau dibantu apa?"
          description="Tanya pakai bahasa sehari-hari aja."
        />
      </div>
    );
  }
  return (
    <MessageScrollerProvider>
      <MessageScroller className="@container flex-1">
        <MessageScrollerViewport>
          <MessageScrollerContent aria-live="polite" aria-busy={isBusy}>
            {messages.map((message, index) => (
              <ChatMessage
                key={message.id}
                message={message}
                isLast={index === messages.length - 1}
              />
            ))}
            <ChatStatus />
          </MessageScrollerContent>
        </MessageScrollerViewport>
        <MessageScrollerButton
          aria-label="Ke pesan terbaru"
          className="inset-s-auto inset-e-1 translate-x-0 rtl:translate-x-0"
        />
      </MessageScroller>
    </MessageScrollerProvider>
  );
}
