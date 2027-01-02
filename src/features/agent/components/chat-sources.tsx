import Link from "next/link";
import { RULES_CHECKED_AT } from "@/features/tax/constants";
import type { RuleSource } from "@/features/tax/types";
import formatLongDate from "@/lib/format-long-date";

interface ChatSourcesProps {
  sources: RuleSource[];
}

export default function ChatSources({ sources }: ChatSourcesProps) {
  return (
    <div className="text-xs text-muted-foreground">
      <p>Sumber resmi, dicek {formatLongDate(RULES_CHECKED_AT)}:</p>
      <ul className="flex flex-wrap gap-x-3">
        {sources.map(({ title, url }) => (
          <li key={url}>
            <Link
              href={url}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-sm py-1 underline underline-offset-4 ring-ring hover:text-foreground focus-visible:ring-2 focus-visible:outline-none"
            >
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
