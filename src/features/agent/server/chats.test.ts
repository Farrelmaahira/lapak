import "dotenv/config";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma } from "@/lib/prisma";
import type { SavedTurn } from "../types";
import getChats from "./chats.service";
import deleteChat from "./delete-chat";
import getChat from "./get-chat";
import getHistory from "./get-history";
import saveTurn from "./save-turn";

const owner = `tes-${crypto.randomUUID()}`;
const stranger = `tes-${crypto.randomUUID()}`;
const users = { id: { in: [owner, stranger] } };
const missing = { status: 404, message: "Obrolan ini sudah tidak ada" };

const turn = (question: string, isVerified = true): Omit<SavedTurn, "id"> => ({
  question,
  answer: `Jawaban ${question}`,
  parts: [{ type: "text", text: question }],
  isVerified,
});

describe.skipIf(!process.env.DATABASE_URL)("obrolan tersimpan", () => {
  beforeAll(async () => {
    await prisma.user.createMany({
      data: [owner, stranger].map((id) => ({
        id,
        name: "Tes",
        email: `${id}@example.test`,
      })),
    });
  });

  afterAll(async () => {
    await prisma.user.deleteMany({ where: users });
    await prisma.$disconnect();
  });

  it("menyimpan giliran berurutan dan hanya mengingat yang terverifikasi", async () => {
    await saveTurn(owner, "urut", { ...turn("1"), attachment: "Struk" });
    for (const question of ["2", "3", "4", "5"])
      await saveTurn(owner, "urut", turn(question));
    await saveTurn(owner, "urut", turn("6", false));

    const { turns } = (await getChat(owner, "urut"))!;
    expect(turns.map(({ question }) => question).join("")).toBe("123456");
    expect(turns[0]).toMatchObject({ ...turn("1"), attachment: "Struk" });
    const history = await getHistory(owner, "urut");
    expect(history.map(({ question }) => question).join("")).toBe("2345");
    expect(Object.keys(history[0])).toEqual(["question", "attachment", "answer"]);
    expect(await getHistory(owner, "belum-ada")).toEqual([]);
  });

  it("memberi judul dari pertanyaan pertama dan menaikkan yang terakhir dipakai", async () => {
    await saveTurn(owner, "judul", turn(`Omzet\n${"a".repeat(80)}`));
    await saveTurn(owner, "lain", turn("Lain"));
    await saveTurn(owner, "judul", turn("Kedua"));

    const [first, second] = await getChats(owner);
    expect(first).toMatchObject({ id: "judul", title: `Omzet ${"a".repeat(54)}` });
    expect(second.id).toBe("lain");
    expect(first.updatedAt > second.updatedAt).toBe(true);
  });

  it("memperlakukan obrolan milik orang lain seperti tidak ada", async () => {
    await saveTurn(owner, "rahasia", turn("Punya pemilik"));

    expect(await getChat(stranger, "rahasia")).toBeNull();
    await expect(deleteChat(stranger, "rahasia")).rejects.toMatchObject(missing);
    expect(await getHistory(stranger, "rahasia")).toEqual([]);
    expect(await getChats(stranger)).toEqual([]);

    await saveTurn(stranger, "rahasia", turn("Punya orang lain"));
    await deleteChat(stranger, "rahasia");
    const chat = await getChat(owner, "rahasia");
    expect(chat).toMatchObject({ title: "Punya pemilik", turns: [turn("Punya pemilik")] });
  });

  it("menerima dua giliran pertama yang datang bersamaan", async () => {
    await Promise.all(["a", "b"].map((text) => saveTurn(owner, "balapan", turn(text))));
    expect((await getChat(owner, "balapan"))?.turns).toHaveLength(2);
  });

  it("membatalkan obrolan baru kalau gilirannya gagal disimpan", async () => {
    const broken = { ...turn("x"), answer: "\0" };
    await expect(saveTurn(owner, "gagal", broken)).rejects.toThrow();
    expect(await getChat(owner, "gagal")).toBeNull();
  });

  it("ikut menghapus giliran saat obrolan atau akun dihapus", async () => {
    await saveTurn(owner, "hapus", turn("x"));
    await deleteChat(owner, "hapus");
    expect(await prisma.chatTurn.count({ where: { userId: owner, chatId: "hapus" } })).toBe(0);
    await expect(deleteChat(owner, "hapus")).rejects.toMatchObject(missing);

    await prisma.user.deleteMany({ where: users });
    expect(await prisma.chatTurn.count({ where: { userId: owner } })).toBe(0);
  });
});
