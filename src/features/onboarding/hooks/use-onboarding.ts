import { useState } from "react";
import type { FormValues } from "@/features/wizard/types";
import useSubmit from "@/hooks/use-submit";
import api from "@/lib/api-client";

export default function useOnboarding() {
  const [isDone, setIsDone] = useState(false);
  const { run, isPending, message } = useSubmit();

  const save = (body: FormValues) =>
    run(async () => {
      await api("/onboarding", { method: "POST", body });
      setIsDone(true);
    });

  return { isDone, isPending, message, save };
}
