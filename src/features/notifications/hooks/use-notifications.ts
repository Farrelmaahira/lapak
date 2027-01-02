import { useSyncExternalStore } from "react";
import notificationStore from "../notification-store";

export default function useNotifications() {
  const { subscribe, getSnapshot, getServerSnapshot, markAllRead, clear } =
    notificationStore;
  const saved = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const items = saved ?? [];
  return {
    items,
    isLoading: saved === null,
    unreadCount: items.filter(({ isRead }) => !isRead).length,
    markAllRead,
    clear,
  };
}
