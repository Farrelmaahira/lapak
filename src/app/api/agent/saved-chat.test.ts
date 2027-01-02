import { beforeEach, expect, test, vi } from "vitest";
import { model, picks } from "@/features/agent/server/fake-models";
import saveTurn from "@/features/agent/server/save-turn";
import getSession from "@/lib/auth/get-session";
import { POST } from "./route";

vi.mock("@/lib/auth/get-session", () => ({ default: vi.fn() }));
vi.mock("@/lib/auth/count-attempts", () => ({ default: async () => 1 }));
vi.mock("@/features/agent/server/get-history", () => ({
  default: async () => [],
}));
vi.mock("@/features/agent/server/save-turn", () => ({ default: vi.fn() }));
vi.mock(
  "@/features/agent/server/models",
  () => import("@/features/agent/server/fake-models"),
);

const ask = async (text: string) => {
  const body = JSON.stringify({ chatId: "t", text });
  const request = new Request("http://test", { method: "POST", body });
  return (await POST(request, {})).text();
};

beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(getSession).mockResolvedValue({ user: { id: "USR-1" } } as never);
});

test("pesan yang ditolak ikut tersimpan, tapi ditandai supaya tidak diingat agen", async () => {
  vi.mocked(saveTurn).mockResolvedValue();
  model.guard.mockResolvedValue(picks("tolak"));
  await ask("resep rendang");
  expect(saveTurn).toHaveBeenCalledExactlyOnceWith(
    "USR-1",
    "t",
    expect.objectContaining({ question: "resep rendang", isVerified: false }),
  );
});

test("jawaban tetap tampil walau obrolannya gagal disimpan", async () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  vi.mocked(saveTurn).mockRejectedValue(new Error("postgres://rahasia"));
  model.guard.mockResolvedValue(picks("sapaan"));
  const body = await ask("halo");
  expect(body).toContain("Bendahara di sini");
  expect(body).not.toMatch(/rahasia|error/);
  expect(log).toHaveBeenCalledOnce();
  log.mockRestore();
});

test("jawaban yang gagal tidak meninggalkan obrolan kosong", async () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  model.guard.mockRejectedValue(new Error("mati"));
  expect(await ask("berapa pajakku?")).toContain("lagi bermasalah");
  expect(saveTurn).not.toHaveBeenCalled();
  log.mockRestore();
});
