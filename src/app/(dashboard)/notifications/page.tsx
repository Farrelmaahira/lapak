import type { Metadata } from "next";
import PageTemplate from "@/components/templates/page-template";
import ClearNotificationsButton from "@/features/notifications/components/clear-notifications-button";
import NotificationList from "@/features/notifications/components/notification-list";

export const metadata: Metadata = { title: "Notifikasi" };

export default function NotificationsPage() {
  return (
    <PageTemplate page="notifications" action={<ClearNotificationsButton />}>
      <NotificationList />
    </PageTemplate>
  );
}
