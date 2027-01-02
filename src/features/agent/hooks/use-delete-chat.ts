import pages from "@/config/pages";
import useApiAction from "@/hooks/use-api-action";
import api from "@/lib/api-client";

export default function useDeleteChat(id: string, title: string) {
  const { run, isPending } = useApiAction();

  const remove = () =>
    run(() => api(`/chats/${id}`, { method: "DELETE" }), {
      success: {
        illustration: "zombieing",
        title: "Obrolan dihapus",
        description: `"${title}" sudah tidak tersimpan lagi.`,
      },
      failure: "Obrolan gagal dihapus",
      redirectTo: pages.ask.href,
    });

  return { remove, isPending };
}
