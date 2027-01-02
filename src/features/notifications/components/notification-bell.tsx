"use client";

import Link from "next/link";
import { useState } from "react";
import Icons from "@/components/icons";
import IllustratedMessage from "@/components/molecules/illustrated-message";
import Button from "@/components/ui/button/button";
import buttonVariants from "@/components/ui/button/button-variants";
import Popover from "@/components/ui/popover/popover";
import PopoverContent from "@/components/ui/popover/popover-content";
import PopoverTitle from "@/components/ui/popover/popover-title";
import PopoverTrigger from "@/components/ui/popover/popover-trigger";
import pages from "@/config/pages";
import useNotificationSession from "../hooks/use-notification-session";
import useNotifications from "../hooks/use-notifications";
import NotificationItem from "./notification-item";

const MAX_ITEMS = 6;

interface NotificationBellProps {
  userId: string;
  signedInAt: string;
}

export default function NotificationBell(props: NotificationBellProps) {
  useNotificationSession(props.userId, props.signedInAt);
  const { items, unreadCount, markAllRead } = useNotifications();
  const [isOpen, setIsOpen] = useState(false);
  const unread = unreadCount > 0 ? `, ${unreadCount} belum dibaca` : "";
  return (
    <Popover
      open={isOpen}
      onOpenChange={(willOpen) => {
        setIsOpen(willOpen);
        if (willOpen) markAllRead();
      }}
    >
      <PopoverTrigger
        render={
          <Button
            variant="secondary"
            size="icon"
            className="relative size-11"
            aria-label={`Notifikasi${unread}`}
          />
        }
      >
        <Icons.notification aria-hidden />
        {unread && (
          <span
            aria-hidden
            className="absolute top-0 right-0 size-3 rounded-full bg-chart-1 ring-2 ring-background"
          />
        )}
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={8}
        className="max-h-[min(32rem,var(--available-height))] w-72 gap-1 rounded-3xl p-2"
      >
        <PopoverTitle className="px-3 pt-2 pb-1 text-lg font-semibold">
          Notifikasi
        </PopoverTitle>
        {items.length === 0 ? (
          <div className="px-4 pt-2 pb-6">
            <IllustratedMessage
              isCompact
              illustration="chilling"
              title="Belum ada kabar"
              description="Setiap perubahan yang kamu buat muncul di sini."
            />
          </div>
        ) : (
          <>
            <ul aria-label="Notifikasi terbaru">
              {items.slice(0, MAX_ITEMS).map((item) => (
                <NotificationItem key={item.id} notification={item} isCompact />
              ))}
            </ul>
            <Link
              href={pages.notifications.href}
              onClick={() => setIsOpen(false)}
              className={buttonVariants({
                variant: "secondary",
                className: "mt-1",
              })}
            >
              Lihat semua
            </Link>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
}
