import Icons from "@/components/icons";
import cn from "@/lib/cn";
import formatDate from "@/lib/format-date";
import type { Notification } from "../schema";

interface NotificationItemProps {
  notification: Notification;
  isCompact?: boolean;
}

export default function NotificationItem(props: NotificationItemProps) {
  const { title, description, at, isError } = props.notification;
  const StatusIcon = isError ? Icons.warning : Icons.check;
  return (
    <li
      className={cn(
        "flex gap-3 px-3",
        props.isCompact ? "py-2" : "py-3 sm:px-3.5",
      )}
    >
      <StatusIcon
        aria-hidden
        className={cn("size-5 shrink-0", isError && "text-destructive")}
      />
      <div className="flex min-w-0 flex-1 flex-col gap-x-6 gap-y-1 text-[0.9375rem] leading-snug wrap-anywhere sm:flex-row sm:justify-between">
        <div className="min-w-0">
          <p className="font-medium">{title}</p>
          {!props.isCompact && (
            <p className="mt-0.5 text-muted-foreground">{description}</p>
          )}
        </div>
        {!props.isCompact && (
          <time
            dateTime={at}
            className="shrink-0 text-sm text-muted-foreground"
          >
            {formatDate(at)}
          </time>
        )}
      </div>
    </li>
  );
}
