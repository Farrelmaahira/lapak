import { onboardingSchema } from "@/features/onboarding/schema";
import createBusiness from "@/features/onboarding/server/create-business";
import handle from "@/lib/api/handle";
import parseBody from "@/lib/api/parse-body";
import requireUser from "@/lib/auth/require-user";

export const POST = handle(async (request) => {
  const { id } = await requireUser();
  await createBusiness(id, await parseBody(request, onboardingSchema));
}, 204);
