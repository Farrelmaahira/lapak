import { productInputSchema } from "@/features/products/schema";
import createProduct from "@/features/products/server/create-product";
import getProducts from "@/features/products/server/products.service";
import handle from "@/lib/api/handle";
import parseBody from "@/lib/api/parse-body";
import requireUser from "@/lib/auth/require-user";

export const GET = handle(async () => {
  await requireUser();
  return getProducts();
});

export const POST = handle(async (request) => {
  await requireUser();
  return createProduct(await parseBody(request, productInputSchema));
}, 201);
