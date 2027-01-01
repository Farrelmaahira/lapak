import { z } from "zod";

const countSchema = z
  .string("Jumlah karyawan wajib diisi.")
  .trim()
  .regex(/^\d+$/, "Jumlah karyawan harus angka bulat.")
  .transform(Number)
  .pipe(z.number().min(1, "Minimal 1 karyawan.").max(10_000, "Maksimal 10.000 karyawan."));

interface EmployeeAnswer {
  hasEmployees: boolean;
  employeeCount?: unknown;
}

/** Jumlah wajib kalau punya karyawan, dan dikosongkan kalau tidak. */
export default function resolveEmployees<Value extends EmployeeAnswer>(
  value: Value,
  context: z.RefinementCtx,
) {
  if (!value.hasEmployees) return { ...value, employeeCount: null };
  const count = countSchema.safeParse(value.employeeCount);
  if (count.success) return { ...value, employeeCount: count.data };
  context.addIssue({
    code: "custom",
    path: ["employeeCount"],
    message: count.error.issues[0].message,
  });
  return z.NEVER;
}
