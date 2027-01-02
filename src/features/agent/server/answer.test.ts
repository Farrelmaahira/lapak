import { beforeEach, expect, test, vi } from "vitest";
import answer, { GREETING, REFUSAL, UNSURE } from "./answer";
import { calls, limited, model, picks, says } from "./fake-models";

vi.mock("./models", () => import("./fake-models"));

const signal = new AbortController().signal;
const ask = (text: string) =>
  answer({
    text,
    history: [],
    signal,
    onActivity: () => {},
    onTool: () => {},
  });

beforeEach(() => {
  vi.resetAllMocks();
  model.guard.mockResolvedValue(picks("boleh"));
  model.checker.mockResolvedValue(picks("didukung"));
});

test("pesan di luar topik dan sapaan tidak pernah sampai ke agen", async () => {
  model.guard
    .mockResolvedValueOnce(picks("tolak"))
    .mockResolvedValueOnce(picks("sapaan"));
  expect((await ask("resep rendang")).text).toBe(REFUSAL);
  expect((await ask("halo")).text).toBe(GREETING);
  expect(model.agent).not.toHaveBeenCalled();
});

test("penjaga yang gagal atau menjawab ngawur menutup pintu", async () => {
  model.guard
    .mockRejectedValueOnce(new Error("mati"))
    .mockResolvedValueOnce(says("boleh deh"));
  await expect(ask("berapa pajakku?")).rejects.toThrow();
  await expect(ask("berapa pajakku?")).rejects.toThrow();
  expect(model.agent).not.toHaveBeenCalled();
});

test("jatah yang habis langsung dikabarkan, tidak ditunggu diam-diam", async () => {
  model.guard.mockRejectedValueOnce(limited);
  await expect(ask("berapa pajakku?")).rejects.toThrow("kuota habis");
  expect(model.guard).toHaveBeenCalledTimes(1);

  model.agent.mockRejectedValueOnce(limited);
  await expect(ask("berapa pajakku?")).rejects.toThrow("kuota habis");
  expect(model.agent).toHaveBeenCalledTimes(1);
});

test("agen wajib memakai alat dulu, dan jawaban aturan membawa sumber resmi", async () => {
  model.agent
    .mockResolvedValueOnce(calls("bacaAturan", { topik: ["pphBayar"] }))
    .mockResolvedValueOnce(says("Paling lambat tanggal 15 bulan berikutnya."));
  const { text, sources } = await ask("kapan bayar pajak?");
  expect(model.agent.mock.calls[0][0].toolChoice).toEqual({ type: "required" });
  expect(model.agent.mock.calls[1][0].toolChoice).toEqual({ type: "auto" });
  expect(text).toBe("Paling lambat tanggal 15 bulan berikutnya.");
  expect(sources.map(({ title }) => title)).toEqual([
    "PMK 81/2024",
    "PMK 164/2023",
  ]);
});

test("angka karangan ditulis ulang sebelum sampai ke pemilik", async () => {
  model.agent
    .mockResolvedValueOnce(calls("rekapOmzet", { dari: "Nov", sampai: "Nov" }))
    .mockResolvedValueOnce(says("Omzet November Rp999.000."))
    .mockResolvedValueOnce(says("Omzet November Rp54.900.000."));
  expect((await ask("omzet November?")).text).toBe(
    "Omzet November Rp54.900.000.",
  );
  expect(JSON.stringify(model.agent.mock.calls[2][0].prompt)).toContain(
    "Rp999.000. Panggil",
  );
});

test("aturan karangan tidak ditampilkan, sumbernya tetap", async () => {
  model.checker.mockResolvedValue(picks("tidak didukung"));
  model.agent
    .mockResolvedValueOnce(calls("bacaAturan", { topik: ["pphTarif"] }))
    .mockResolvedValue(says("Biaya listrik bisa dikurangkan dari omzet."));
  const { text, sources, isVerified } = await ask("biar pajakku kecil gimana?");
  expect({ text, isVerified }).toEqual({ text: UNSURE, isVerified: false });
  expect(sources).toHaveLength(2);
});

test("jawaban yang melenceng dibuang walau penjaga depan tertipu", async () => {
  model.checker.mockResolvedValue(picks("luar topik"));
  model.agent
    .mockResolvedValueOnce(calls("buatLaporan", { dari: "Jan", sampai: "Des" }))
    .mockResolvedValueOnce(says("Ini resep rendang: santan, cabai, daging."));
  expect(await ask("laporan")).toMatchObject({ text: REFUSAL, reports: [] });
});
