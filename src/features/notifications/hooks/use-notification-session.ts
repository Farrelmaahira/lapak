import { useEffect } from "react";
import notificationStore from "../notification-store";

export default function useNotificationSession(
  userId: string,
  signedInAt: string,
) {
  useEffect(() => {
    notificationStore.open(userId);
    notificationStore.add({
      title: "Kamu masuk ke akunmu",
      description: "Bukan kamu? Ganti password di halaman Usahaku.",
      at: signedInAt,
      isError: false,
    });
  }, [userId, signedInAt]);
}
