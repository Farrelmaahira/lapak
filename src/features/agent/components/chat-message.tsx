import Bubble from "@/components/ui/bubble/bubble";
import BubbleContent from "@/components/ui/bubble/bubble-content";
import MessageScrollerItem from "@/components/ui/message-scroller/message-scroller-item";
import Message from "@/components/ui/message/message";
import MessageContent from "@/components/ui/message/message-content";
import ReportCard from "@/features/reports/components/report-card";
import type { BendaharaMessage } from "../types";
import ChatAttachment from "./chat-attachment";
import ChatProposal from "./chat-proposal";
import ChatSources from "./chat-sources";
import ChatTools from "./chat-tools";

interface ChatMessageProps {
  message: BendaharaMessage;
  isLast: boolean;
}

export default function ChatMessage({ message, isLast }: ChatMessageProps) {
  const isUser = message.role === "user";
  return (
    <MessageScrollerItem messageId={message.id} scrollAnchor={isUser}>
      <Message align={isUser ? "end" : "start"}>
        <MessageContent>
          <span className="sr-only">{isUser ? "Kamu" : "Bendahara"}:</span>
          {message.parts.map((part, index) => {
            switch (part.type) {
              case "text":
                return (
                  <Bubble
                    key={index}
                    variant={isUser ? "default" : "muted"}
                    className="@max-md:max-w-[94%]"
                  >
                    <BubbleContent className="whitespace-pre-line">
                      {part.text}
                    </BubbleContent>
                  </Bubble>
                );
              case "file":
                return <ChatAttachment key={index} file={part} />;
              case "data-activity":
                return <ChatTools key={index} tools={part.data.tools} />;
              case "data-proposal":
                return (
                  <ChatProposal
                    key={index}
                    tasks={part.data.tasks}
                    isLast={isLast}
                  />
                );
              case "data-report":
                return <ReportCard key={index} report={part.data} />;
              case "data-sources":
                return <ChatSources key={index} sources={part.data} />;
              default:
                return null;
            }
          })}
        </MessageContent>
      </Message>
    </MessageScrollerItem>
  );
}
