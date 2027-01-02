import "dotenv/config";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma } from "@/lib/prisma";
import getChats from "./chats.service";
import renameChat from "./rename-chat";
import saveTurn from "./save-turn";

const owner = `tes-${crypto.randomUUID()}`;
const missing = { status: 404, message: "Obrolan ini sudah tidak ada" };
const turn = (question: string) => ({ question, answer: "Ya", parts: [], isVerified: true });

describe.skipIf(!process.env.DATABASE_URL)("nama obrolan", () => {
  beforeAll(async () => {
    await prisma.user.create({
      data: { id: owner, name: "Tes", email: `${owner}@example.test` },
    });
  });

  afterAll(async () => {
    await prisma.user.deleteMany({ where: { id: owner } });
    await prisma.$disconnect();
  });

  it("mengganti nama tanpa mengubah urutan, dan nama itu bertahan", async () => {
    await saveTurn(owner, "nama", turn("Lama"));
    await saveTurn(owner, "terbaru", turn("Terbaru"));
    const before = await getChats(owner);
    await renameChat(owner, "nama", "Pajak");
    const renamed = before.map((chat) => (chat.id === "nama" ? { ...chat, title: "Pajak" } : chat));
    expect(await getChats(owner)).toEqual(renamed);

    await saveTurn(owner, "nama", turn("Lanjut"));
    expect((await getChats(owner))[0]).toMatchObject({ id: "nama", title: "Pajak" });
    await expect(renameChat(owner, "belum-ada", "x")).rejects.toMatchObject(missing);
  });

  it("menolak orang lain dan tidak mengubah namanya", async () => {
    await saveTurn(owner, "rahasia", turn("Punya pemilik"));
    await expect(renameChat("orang-lain", "rahasia", "Curi")).rejects.toMatchObject(missing);
    expect((await getChats(owner))[0].title).toBe("Punya pemilik");
  });
});
