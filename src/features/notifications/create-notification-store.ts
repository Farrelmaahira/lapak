import readNotifications from "./read-notifications";
import type { Notification } from "./schema";

const MAX_NOTIFICATIONS = 30;

type NewNotification = Omit<Notification, "id" | "isRead">;

export default function createNotificationStore() {
  const listeners = new Set<() => void>();
  let key = "";
  let items: Notification[] | null = null;

  const show = (next: Notification[]) => {
    items = next;
    listeners.forEach((listener) => listener());
  };
  const write = (name: string, value: string) => {
    try {
      localStorage.setItem(name, value);
    } catch {}
  };
  const save = (next: Notification[]) => {
    write(key, JSON.stringify(next));
    show(next);
  };

  return {
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    getSnapshot: () => items,
    getServerSnapshot: () => null,
    open: (userId: string) => {
      key = `lapak:notifikasi:${userId}`;
      show(readNotifications(key));
    },
    add: (notification: NewNotification) => {
      if (!key) return;
      const clearedAt = localStorage.getItem(`${key}:dihapus`) ?? "";
      if (notification.at <= clearedAt) return;
      const id = `${notification.at} ${notification.title}`;
      const saved = readNotifications(key);
      if (saved.some((item) => item.id === id)) return;
      const next = [{ ...notification, id, isRead: false }, ...saved];
      next.sort((a, b) => b.at.localeCompare(a.at));
      save(next.slice(0, MAX_NOTIFICATIONS));
    },
    markAllRead: () =>
      save(readNotifications(key).map((item) => ({ ...item, isRead: true }))),
    clear: () => {
      write(`${key}:dihapus`, new Date().toISOString());
      save([]);
    },
  };
}
