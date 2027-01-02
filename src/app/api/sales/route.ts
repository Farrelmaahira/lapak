import { saleInputSchema } from "@/features/sales/schema";
import createSale from "@/features/sales/server/create-sale";
import handle from "@/lib/api/handle";
import parseBody from "@/lib/api/parse-body";
import requireUser from "@/lib/auth/require-user";

export async function GET() {
  return Response.json({ error: "Belum dibuat" }, { status: 501 });
}

export const POST = handle(async (request) => {
  await requireUser();
  return createSale(await parseBody(request, saleInputSchema));
}, 201);
