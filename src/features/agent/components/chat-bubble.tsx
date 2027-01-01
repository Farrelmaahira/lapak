import Bubble from "@/components/ui/bubble/bubble";
import BubbleContent from "@/components/ui/bubble/bubble-content";
import MessageScrollerItem from "@/components/ui/message-scroller/message-scroller-item";
import Message from "@/components/ui/message/message";
import MessageContent from "@/components/ui/message/message-content";
import type { ChatMessage } from "../types";

interface ChatBubbleProps {
  message: ChatMessage;
}

export default function ChatBubble({ message }: ChatBubbleProps) {
  const isUser = message.from === "user";
  return (
    <MessageScrollerItem messageId={message.id} scrollAnchor={isUser}>
      <Message align={isUser ? "end" : "start"}>
        <MessageContent>
          <span className="sr-only">{isUser ? "Kamu" : "LAPAK"}:</span>
          <Bubble variant={isUser ? "default" : "muted"}>
            <BubbleContent>{message.text}</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </MessageScrollerItem>
  );
}
