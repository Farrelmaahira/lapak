import { productInputSchema } from "@/features/products/schema";
import createProduct from "@/features/products/server/create-product";
import getProducts from "@/features/products/server/products.service";
import handle from "@/lib/api/handle";
import parseBody from "@/lib/api/parse-body";

export const GET = handle(() => getProducts());

export const POST = handle(
  async (request) => createProduct(await parseBody(request, productInputSchema)),
  201,
);
