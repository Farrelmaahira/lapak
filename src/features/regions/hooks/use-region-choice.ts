import { useState } from "react";
import type { FormValues } from "@/features/wizard/types";
import useRegions from "./use-regions";

/** Mengganti provinsi mengosongkan kotanya. */
export default function useRegionChoice(values: FormValues) {
  const [provinceId, setProvinceId] = useState(values.provinceId || null);
  const [cityId, setCityId] = useState(values.cityId || null);
  const provinces = useRegions("/provinces");
  const cities = useRegions(provinceId && `/cities/${provinceId}`);

  const pickProvince = (id: string | null) => {
    setProvinceId(id);
    setCityId(null);
  };

  return {
    provinces,
    cities,
    province: provinces.options.find(({ value }) => value === provinceId) ?? null,
    city: cities.options.find(({ value }) => value === cityId) ?? null,
    hasProvince: !!provinceId,
    pickProvince,
    pickCity: setCityId,
  };
}
