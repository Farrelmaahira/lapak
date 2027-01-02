import { importSchema, MAX_BODY_BYTES } from "@/features/sales-import/schema";
import importSales from "@/features/sales-import/server/import-sales";
import handle from "@/lib/api/handle";
import parseBody from "@/lib/api/parse-body";
import requireUser from "@/lib/auth/require-user";

export const POST = handle(async (request) => {
  await requireUser();
  return importSales(await parseBody(request, importSchema, MAX_BODY_BYTES));
}, 201);
