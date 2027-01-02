"use client";

import { useEffect } from "react";
import EmptyState from "@/components/molecules/empty-state";
import Card from "@/components/ui/card/card";
import useNotifications from "../hooks/use-notifications";
import NotificationItem from "./notification-item";
import NotificationListSkeleton from "./notification-list-skeleton";

export default function NotificationList() {
  const { items, isLoading, unreadCount, markAllRead } = useNotifications();

  useEffect(() => {
    if (unreadCount > 0) markAllRead();
  }, [unreadCount, markAllRead]);

  if (isLoading) return <NotificationListSkeleton />;
  if (items.length === 0) {
    return (
      <EmptyState
        illustration="chilling"
        title="Belum ada kabar"
        description="Setiap perubahan yang kamu buat muncul di sini."
      />
    );
  }
  return (
    <Card className="p-2">
      <ul aria-label="Semua notifikasi" className="flex flex-col gap-1">
        {items.map((item) => (
          <NotificationItem key={item.id} notification={item} />
        ))}
      </ul>
    </Card>
  );
}
