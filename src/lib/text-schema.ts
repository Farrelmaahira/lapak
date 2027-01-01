import { z } from "zod";
import cleanText from "./clean-text";

export default function textSchema(label: string, min: number, max: number) {
  return z
    .string(`${label} wajib diisi.`)
    .transform(cleanText)
    .pipe(
      z
        .string()
        .min(1, `${label} wajib diisi.`)
        .min(min, `${label} minimal ${min} karakter.`)
        .max(max, `${label} maksimal ${max} karakter.`),
    );
}
