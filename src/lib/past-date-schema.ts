import { z } from "zod";
import today from "./today";

export default function pastDateSchema(label: string) {
  return z.iso
    .date(`${label} belum benar.`)
    .refine((value) => value <= today(), `${label} tidak boleh di masa depan.`);
}
