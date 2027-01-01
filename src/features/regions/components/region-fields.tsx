import SearchSelectField from "@/components/molecules/search-select-field";
import type { StepFieldsProps } from "@/features/wizard/types";
import useRegionChoice from "../hooks/use-region-choice";

const FAILED = ["Daftar daerah belum bisa dimuat. Kembali, lalu coba lagi."];

/** Provinsi dipilih dulu, lalu kotanya menyusul. */
export default function RegionFields({ values, errors }: StepFieldsProps) {
  const choice = useRegionChoice(values);
  const { provinces, cities, province, city, hasProvince, pickProvince, pickCity } = choice;
  return (
    <>
      <SearchSelectField
        name="provinceId"
        label="Provinsi"
        placeholder={provinces.isLoading ? "Memuat daftar" : "Cari provinsi"}
        options={provinces.options}
        value={province}
        onValueChange={(option) => pickProvince(option?.value ?? null)}
        errors={provinces.hasFailed ? FAILED : errors.provinceId}
      />
      <SearchSelectField
        name="cityId"
        label="Kota atau kabupaten"
        placeholder={cities.isLoading ? "Memuat daftar" : "Cari kota"}
        options={cities.options}
        value={city}
        onValueChange={(option) => pickCity(option?.value ?? null)}
        disabled={!hasProvince}
        errors={cities.hasFailed ? FAILED : errors.cityId}
      />
    </>
  );
}
