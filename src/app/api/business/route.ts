import { businessInputSchema } from "@/features/business/schema";
import getBusiness from "@/features/business/server/business.service";
import updateBusiness from "@/features/business/server/update-business";
import handle from "@/lib/api/handle";
import parseBody from "@/lib/api/parse-body";
import requireUser from "@/lib/auth/require-user";

export const GET = handle(async () => {
  await requireUser();
  return getBusiness();
});

export const PUT = handle(async (request) => {
  const { id } = await requireUser();
  await updateBusiness(id, await parseBody(request, businessInputSchema));
}, 204);
