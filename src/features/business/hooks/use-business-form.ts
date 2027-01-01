import useApiAction from "@/hooks/use-api-action";
import useZodForm from "@/hooks/use-zod-form";
import api from "@/lib/api-client";
import { businessFormSchema } from "../schema";

export default function useBusinessForm() {
  const { run, isPending } = useApiAction();
  const { errors, onSubmit } = useZodForm(businessFormSchema, (body) =>
    run(() => api("/business", { method: "PUT", body }), {
      success: {
        illustration: "selfie",
        title: "Profil usaha disimpan",
        description: "Data usahamu sudah diperbarui.",
      },
      failure: "Profil usaha gagal disimpan",
    }),
  );
  return { errors, isPending, onSubmit };
}
