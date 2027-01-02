import ApiError from "@/lib/api/api-error";
import getRegions from "./get-regions";

export default async function findCity(provinceId: string, cityId: string) {
  const province = (await getRegions()).find(({ code }) => code === provinceId);
  const city =
    province && (await getRegions(provinceId)).find(({ code }) => code === cityId);
  if (!city) {
    throw new ApiError(422, "Ada isian yang belum benar", { cityId: ["Pilih kota dari daftar."] });
  }
  return { cityId, city: city.name, province: province.name };
}
