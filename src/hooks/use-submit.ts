import { useState, useTransition } from "react";
import ApiError from "@/lib/api/api-error";

/** Menjalankan pengiriman form dan menampilkan galatnya di form, bukan toast. */
export default function useSubmit() {
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  const run = (task: () => Promise<void>) => {
    setMessage("");
    startTransition(async () => {
      try {
        await task();
      } catch (error) {
        if (!(error instanceof ApiError)) throw error;
        setMessage(Object.values(error.fields ?? {}).flat().join(" ") || error.message);
      }
    });
  };

  return { run, isPending, message };
}
