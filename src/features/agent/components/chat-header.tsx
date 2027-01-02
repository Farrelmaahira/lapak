"use client";

import Link from "next/link";
import Icons from "@/components/icons";
import buttonVariants from "@/components/ui/button/button-variants";
import pages from "@/config/pages";
import useInlineEditing from "@/hooks/use-inline-editing";
import ChatActions from "./chat-actions";
import RenameChatForm from "./rename-chat-form";

interface ChatHeaderProps {
  id: string;
  title?: string;
}

export default function ChatHeader({ id, title }: ChatHeaderProps) {
  const { isEditing, start, stop, buttonRef } = useInlineEditing();
  return (
    <div className="flex min-h-11 items-center gap-2">
      <Link
        href={pages.ask.href}
        aria-label="Kembali ke semua obrolan"
        className={buttonVariants({ variant: "outline", size: "icon" })}
      >
        <Icons.chevronLeft aria-hidden />
      </Link>
      {title && isEditing ? (
        <>
          <h1 className="sr-only">{title}</h1>
          <RenameChatForm id={id} title={title} onClose={stop} />
        </>
      ) : (
        <>
          <h1
            onClick={title ? start : undefined}
            className="line-clamp-2 min-w-0 flex-1 text-base leading-tight font-semibold tracking-tight wrap-anywhere md:text-xl"
          >
            {title ?? "Obrolan baru"}
          </h1>
          {title && (
            <ChatActions
              id={id}
              title={title}
              renameRef={buttonRef}
              onRename={start}
            />
          )}
        </>
      )}
    </div>
  );
}
