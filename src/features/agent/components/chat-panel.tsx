import Card from "@/components/ui/card/card";
import CardContent from "@/components/ui/card/card-content";
import { DEFAULT_SUGGESTIONS } from "../suggestions";
import ChatThread from "./chat-thread";

export default function ChatPanel() {
  return (
    <Card className="h-[calc(100svh-10rem)] min-h-80">
      <CardContent className="flex min-h-0 flex-1 flex-col gap-4">
        <ChatThread suggestions={DEFAULT_SUGGESTIONS} />
      </CardContent>
    </Card>
  );
}
