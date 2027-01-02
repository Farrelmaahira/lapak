import { z } from "zod";
import ApiError from "./api-error";
import parseJson from "./parse-json";
import readBody from "./read-body";

export default async function parseBody<Schema extends z.ZodType>(
  request: Request,
  schema: Schema,
  maxBytes?: number,
): Promise<z.output<Schema>> {
  const text = await readBody(request, maxBytes);
  const result = schema.safeParse(parseJson(text));
  if (result.success) return result.data;
  throw new ApiError(
    422,
    "Ada isian yang belum benar",
    z.flattenError(result.error).fieldErrors,
  );
}
