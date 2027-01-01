import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";
import ApiError from "@/lib/api/api-error";

interface ApiActionOptions {
  success: string;
  description?: string;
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
        toast.error(error.message, { description: details.join(". ") });
        return;
      }
      toast.success(options.success, { description: options.description });
      if (options.redirectTo) router.push(options.redirectTo);
      router.refresh();
    });

  return { run, isPending };
}
