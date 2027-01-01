import { z } from "zod";

export default function digitsSchema(label: string, length: number) {
  return z
    .string(`${label} wajib diisi.`)
    .transform((value) => value.replace(/[\s.-]/g, ""))
    .pipe(z.string().regex(new RegExp(`^\\d{${length}}$`), `${label} harus ${length} digit.`));
}
