import { z } from "zod";

interface DigitsOptions {
  isOptional?: boolean;
}

export default function digitsSchema(
  label: string,
  length: number,
  { isOptional = false }: DigitsOptions = {},
) {
  const pattern = `\\d{${length}}${isOptional ? "|" : ""}`;
  return z
    .string(`${label} wajib diisi.`)
    .transform((value) => value.replace(/[\s.-]/g, ""))
    .pipe(z.string().regex(new RegExp(`^(${pattern})$`), `${label} harus ${length} digit.`));
}
