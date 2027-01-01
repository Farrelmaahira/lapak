import { onboardingSchema } from "@/features/onboarding/schema";
import createBusiness from "@/features/onboarding/server/create-business";
import ApiError from "@/lib/api/api-error";
import handle from "@/lib/api/handle";
import parseBody from "@/lib/api/parse-body";
import getSession from "@/lib/auth/get-session";

export const POST = handle(async (request) => {
  const session = await getSession();
  if (!session) throw new ApiError(401, "Masuk dulu, ya");
  await createBusiness(session.user.id, await parseBody(request, onboardingSchema));
}, 204);
