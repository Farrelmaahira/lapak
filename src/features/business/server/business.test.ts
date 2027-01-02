import "dotenv/config";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import requireUser from "@/lib/auth/require-user";
import { prisma } from "@/lib/prisma";
import getBusiness from "./business.service";
import updateBusiness from "./update-business";

vi.unmock("@/features/business/server/business.service");
vi.mock("@/lib/auth/require-user", () => ({ default: vi.fn() }));
vi.mock("@/features/regions/get-regions", () => ({
  default: async (province?: string) =>
    province
      ? [{ code: "31.74", name: "Kota Administrasi Jakarta Selatan" }]
      : [{ code: "31", name: "DKI Jakarta" }],
}));

const [owner, other, fresh] = ["a", "b", "c"].map((id) => `tes-${id}-${crypto.randomUUID()}`);
const readAs = async (id: string) => {
  const user = await prisma.user.findUniqueOrThrow({ where: { id } });
  vi.mocked(requireUser).mockResolvedValue(user as never);
  return getBusiness();
};

describe.skipIf(!process.env.DATABASE_URL)("profil usaha", () => {
  beforeAll(async () => {
    for (const id of [owner, other, fresh])
      await prisma.user.create({
        data: { id, name: `Nama ${id}`, email: `${id}@example.test` },
      });
    await prisma.business.createMany({
      data: [owner, other].map((userId) => ({
        userId,
        name: `Usaha ${userId}`,
        fnbType: "Kafe",
        legalForm: "Perorangan",
        cityId: "32.73",
        city: "Kota Bandung",
        province: "Jawa Barat",
        address: "Jalan Tes 1",
        nib: "1234567890123",
        npwp: "1234567890123456",
        revenueRange: "Sampai Rp 500 juta",
        hasEmployees: false,
        pbjtStatus: "Ya",
      })),
    });
  });

  afterAll(async () => {
    await prisma.user.deleteMany({ where: { id: { in: [owner, other, fresh] } } });
    await prisma.$disconnect();
  });

  it("hanya membaca dan mengubah usaha milik akun yang login", async () => {
    const before = await readAs(other);
    const fields = { name: "Kedai Baru", owner: "Sari", type: "Restoran" as const, npwp: "6543210987654321", pbjtRate: 7.5 };
    await updateBusiness(owner, { ...fields, provinceId: "31", cityId: "31.74" });
    expect(await readAs(owner)).toEqual({
      ...fields,
      cityId: "31.74",
      city: "Kota Administrasi Jakarta Selatan",
    });
    expect(await readAs(other)).toEqual(before);
    expect(before).toMatchObject({ name: `Usaha ${other}`, pbjtRate: 10 });
  });

  it("menolak kota di luar daftar tanpa mengubah apa pun", async () => {
    const before = await readAs(owner);
    const input = { ...before, owner: "Lain", type: "Kafe" as const, provinceId: "31" };
    const { city: _city, ...wrong } = { ...input, cityId: "31.99" };
    await expect(updateBusiness(owner, wrong)).rejects.toMatchObject({ status: 422 });
    expect(await readAs(owner)).toEqual(before);
  });

  it("mengarahkan akun tanpa data usaha ke pengisian data", async () => {
    await expect(readAs(fresh)).rejects.toMatchObject({
      digest: expect.stringContaining("/onboarding"),
    });
  });
});
