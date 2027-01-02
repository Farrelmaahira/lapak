import useApiAction from "@/hooks/use-api-action";
import { authClient } from "@/lib/auth-client";
import authRequest from "../auth-request";

export default function useLogout() {
  const { run, isPending } = useApiAction();
  const logout = () =>
    run(() => authRequest(authClient.signOut()), {
      failure: "Belum berhasil keluar",
      redirectTo: "/login",
    });
  return { logout, isPending };
}
