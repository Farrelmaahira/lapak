import getRegions from "@/features/regions/get-regions";
import ApiError from "@/lib/api/api-error";
import handle from "@/lib/api/handle";

export const GET = handle(
  async (_request, { params }: RouteContext<"/api/cities/[province]">) => {
    const { province } = await params;
    if (!/^\d{2}$/.test(province))
      throw new ApiError(404, "Provinsi tidak ditemukan");
    return getRegions(province);
  },
);
