import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { ActionToastProps } from "@/components/molecules/action-toast";
import showActionToast from "@/components/molecules/show-action-toast";
import ApiError from "@/lib/api/api-error";

interface ApiActionOptions {
  success?: ActionToastProps;
  /** Judul kalau gagal. Penjelasannya diambil dari server. */
  failure: string;
  redirectTo?: string;
}

export default function useApiAction() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const run = (request: () => Promise<unknown>, options: ApiActionOptions) =>
    startTransition(async () => {
      try {
        await request();
      } catch (error) {
        if (!(error instanceof ApiError)) throw error;
        const details = Object.values(error.fields ?? {}).flat();
        showActionToast({
          illustration: "clumsy",
          title: options.failure,
          description: `${details.join(". ") || error.message}.`.replace(/\.+$/, "."),
          isError: true,
        });
        return;
      }
      if (options.success) showActionToast(options.success);
      if (options.redirectTo) router.push(options.redirectTo);
      router.refresh();
    });

  return { run, isPending };
}
