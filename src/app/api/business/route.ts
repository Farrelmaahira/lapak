import { businessInputSchema } from "@/features/business/schema";
import getBusiness from "@/features/business/server/business.service";
import updateBusiness from "@/features/business/server/update-business";
import handle from "@/lib/api/handle";
import parseBody from "@/lib/api/parse-body";

export const GET = handle(() => getBusiness());

export const PUT = handle(async (request) =>
  updateBusiness(await parseBody(request, businessInputSchema)),
);
