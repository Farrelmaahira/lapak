export const FNB_TYPES = [
  "Kafe",
  "Restoran",
  "Warung makan",
  "Katering",
  "Toko roti dan kue",
  "Kedai minuman",
  "Gerobak atau food truck",
  "Lainnya",
] as const;

export const PERSONAL_FORMS = ["Perorangan"] as const;
export const COMPANY_FORMS = ["CV", "Firma", "PT", "Koperasi"] as const;
export const LEGAL_FORMS = [...PERSONAL_FORMS, ...COMPANY_FORMS] as const;

export const REVENUE_RANGES = [
  "Sampai Rp 500 juta",
  "Rp 500 juta sampai Rp 4,8 miliar",
  "Di atas Rp 4,8 miliar",
] as const;

export const YES_NO = ["Ya", "Tidak"] as const;
export const PBJT_STATUSES = ["Ya", "Tidak", "Belum tahu"] as const;
