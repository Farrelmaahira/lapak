import getSession from "@/lib/auth/get-session";
import NotificationBell from "./notification-bell";

export default async function NotificationSection() {
  const session = await getSession();
  if (!session) return null;
  return (
    <NotificationBell
      userId={session.user.id}
      signedInAt={session.session.createdAt.toISOString()}
    />
  );
}
