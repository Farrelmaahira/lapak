import { type Notification, notificationsSchema } from "./schema";

export default function readNotifications(key: string): Notification[] {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "[]");
    return notificationsSchema.parse(saved);
  } catch {
    return [];
  }
}
