import findCity from "@/features/regions/find-city";
import ApiError from "@/lib/api/api-error";
import { prisma } from "@/lib/prisma";
import type { OnboardingInput } from "../schema";

export default async function createBusiness(userId: string, input: OnboardingInput) {
  const { provinceId, cityId, ...fields } = input;
  const region = await findCity(provinceId, cityId);
  const { count } = await prisma.business.createMany({
    data: {
      ...fields,
      ...region,
      userId,
      legalForm: "Perorangan",
    },
    skipDuplicates: true,
  });
  if (count === 0) throw new ApiError(409, "Data usaha kamu sudah tersimpan");
}
