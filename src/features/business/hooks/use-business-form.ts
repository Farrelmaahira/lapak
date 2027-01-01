import useApiAction from "@/hooks/use-api-action";
import useZodForm from "@/hooks/use-zod-form";
import api from "@/lib/api-client";
import { businessFormSchema } from "../schema";

export default function useBusinessForm() {
  const { run, isPending } = useApiAction();
  const { errors, onSubmit } = useZodForm(businessFormSchema, (body) =>
    run(() => api("/business", { method: "PUT", body }), { success: "Profil usaha disimpan" }),
  );
  return { errors, isPending, onSubmit };
}
