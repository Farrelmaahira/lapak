import Spinner from "@/components/ui/spinner/spinner";
import useBendahara from "../hooks/use-bendahara";
import ChatError from "./chat-error";
import ChatNote from "./chat-note";

export default function ChatStatus() {
  const { activity, errorMessage, needsLogin, retry } = useBendahara();
  if (errorMessage) {
    return (
      <ChatError
        message={errorMessage}
        needsLogin={needsLogin}
        onRetry={retry}
      />
    );
  }
  if (!activity) return null;
  return (
    <ChatNote
      icon={<Spinner role="presentation" aria-label={undefined} aria-hidden />}
    >
      {activity}
    </ChatNote>
  );
}
