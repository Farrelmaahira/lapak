import getRegions from "@/features/regions/get-regions";
import ApiError from "@/lib/api/api-error";
import { prisma } from "@/lib/prisma";
import type { OnboardingInput } from "../schema";

const toDate = (value?: string) => (value ? new Date(value) : null);

export default async function createBusiness(userId: string, input: OnboardingInput) {
  const { provinceId, deedDate, decreeDate, ...fields } = input;
  const province = (await getRegions()).find(({ code }) => code === provinceId);
  const city =
    province && (await getRegions(provinceId)).find(({ code }) => code === input.cityId);
  if (!city) {
    throw new ApiError(422, "Ada isian yang belum benar", { cityId: ["Pilih kota dari daftar."] });
  }
  const { count } = await prisma.business.createMany({
    data: {
      ...fields,
      userId,
      city: city.name,
      province: province.name,
      deedDate: toDate(deedDate),
      decreeDate: toDate(decreeDate),
    },
    skipDuplicates: true,
  });
  if (count === 0) throw new ApiError(409, "Data usaha kamu sudah tersimpan");
}
