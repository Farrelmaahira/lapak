import { toast } from "sonner";
import notificationStore from "@/features/notifications/notification-store";
import ActionToast, { type ActionToastProps } from "./action-toast";

export default function showActionToast(props: ActionToastProps) {
  const { title, description, isError = false } = props;
  notificationStore.add({
    title,
    description,
    isError,
    at: new Date().toISOString(),
  });
  toast.custom((id) => <ActionToast {...props} onClose={() => toast.dismiss(id)} />, {
    duration: isError ? 7000 : 5000,
  });
}
