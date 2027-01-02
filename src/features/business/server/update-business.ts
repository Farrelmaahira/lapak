import findCity from "@/features/regions/find-city";
import { prisma } from "@/lib/prisma";
import type { BusinessInput } from "../schema";

export default async function updateBusiness(
  userId: string,
  input: BusinessInput,
): Promise<void> {
  const { owner, type, provinceId, cityId, ...fields } = input;
  const region = await findCity(provinceId, cityId);
  await prisma.user.update({
    where: { id: userId },
    data: {
      name: owner,
      business: { update: { ...fields, ...region, fnbType: type } },
    },
  });
}
