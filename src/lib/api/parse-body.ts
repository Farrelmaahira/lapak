import { z } from "zod";
import ApiError from "./api-error";

export default async function parseBody<Schema extends z.ZodType>(
  request: Request,
  schema: Schema,
): Promise<z.output<Schema>> {
  const body = await request.json().catch(() => {
    throw new ApiError(400, "Isi permintaan bukan JSON yang benar");
  });
  const result = schema.safeParse(body);
  if (result.success) return result.data;
  throw new ApiError(422, "Ada isian yang belum benar", z.flattenError(result.error).fieldErrors);
}
