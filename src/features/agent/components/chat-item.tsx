import Link from "next/link";
import pages from "@/config/pages";
import formatDate from "@/lib/format-date";
import useInlineEditing from "@/hooks/use-inline-editing";
import type { ChatSummary } from "../types";
import ChatActions from "./chat-actions";
import RenameChatForm from "./rename-chat-form";

interface ChatItemProps {
  chat: ChatSummary;
  listRef: React.RefObject<HTMLElement | null>;
}

export default function ChatItem({ chat, listRef }: ChatItemProps) {
  const { id, title, updatedAt } = chat;
  const { isEditing, start, stop, buttonRef } = useInlineEditing();
  if (isEditing) {
    return (
      <li className="flex min-h-14 items-center px-1.5 py-2">
        <RenameChatForm id={id} title={title} onClose={stop} />
      </li>
    );
  }
  return (
    <li className="flex items-center gap-1 rounded-2xl pr-1.5 transition-colors hover:bg-muted">
      <Link
        href={`${pages.ask.href}/${id}`}
        className="flex min-w-0 flex-1 flex-col gap-x-6 rounded-2xl px-3.5 py-2.5 ring-ring/50 outline-none focus-visible:ring-3 sm:min-h-14 sm:flex-row sm:items-center sm:justify-between"
      >
        <span className="line-clamp-2 leading-snug font-medium wrap-anywhere">
          {title}
        </span>
        <time
          dateTime={updatedAt}
          className="shrink-0 text-sm text-muted-foreground"
        >
          {formatDate(updatedAt)}
        </time>
      </Link>
      <ChatActions
        id={id}
        title={title}
        renameRef={buttonRef}
        onRename={start}
        focusAfterDelete={listRef}
      />
    </li>
  );
}
