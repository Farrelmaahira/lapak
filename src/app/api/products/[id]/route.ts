import { productInputSchema } from "@/features/products/schema";
import deleteProduct from "@/features/products/server/delete-product";
import getProduct from "@/features/products/server/get-product";
import updateProduct from "@/features/products/server/update-product";
import ApiError from "@/lib/api/api-error";
import handle from "@/lib/api/handle";
import parseBody from "@/lib/api/parse-body";
import requireUser from "@/lib/auth/require-user";

type Context = RouteContext<"/api/products/[id]">;

export const GET = handle(async (_request, { params }: Context) => {
  await requireUser();
  const product = await getProduct((await params).id);
  if (!product) throw new ApiError(404, "Dagangan ini sudah tidak ada");
  return product;
});

export const PUT = handle(async (request, { params }: Context) => {
  await requireUser();
  return updateProduct(
    (await params).id,
    await parseBody(request, productInputSchema),
  );
});

export const DELETE = handle(async (_request, { params }: Context) => {
  await requireUser();
  return deleteProduct((await params).id);
}, 204);
