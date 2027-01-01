import { toast } from "sonner";
import ActionToast, { type ActionToastProps } from "./action-toast";

export default function showActionToast(props: ActionToastProps) {
  toast.custom((id) => <ActionToast {...props} onClose={() => toast.dismiss(id)} />, {
    duration: props.isError ? 7000 : 5000,
  });
}
