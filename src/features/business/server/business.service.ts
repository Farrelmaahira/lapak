import { redirect } from "next/navigation";
import requireUser from "@/lib/auth/require-user";
import { prisma } from "@/lib/prisma";
import type { Business } from "../types";

export default async function getBusiness(): Promise<Business> {
  const user = await requireUser();
  const business = await prisma.business.findUnique({
    where: { userId: user.id },
    select: {
      name: true,
      fnbType: true,
      cityId: true,
      city: true,
      npwp: true,
      pbjtRate: true,
    },
  });
  if (!business) redirect("/onboarding");
  const { fnbType, ...fields } = business;
  return { ...fields, type: fnbType, owner: user.name };
}
