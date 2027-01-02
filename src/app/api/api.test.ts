import { expect, test, vi } from "vitest";
import getSales from "@/features/sales/server/sales.service";
import getSession from "@/lib/auth/get-session";
import { GET as getBusiness, PUT as putBusiness } from "./business/route";
import { DELETE as deleteChat, PUT as putChat } from "./chats/[id]/route";
import { POST as postOnboarding } from "./onboarding/route";
import { DELETE, GET, PUT } from "./products/[id]/route";
import { GET as LIST, POST } from "./products/route";
import { POST as IMPORT } from "./sales/import/route";
import { POST as SELL } from "./sales/route";

vi.mock("@/lib/auth/get-session", () => ({
  default: vi.fn(() => ({ user: { id: "USR-1" } })),
}));

const send = (body: unknown) =>
  new Request("http://test", { method: "POST", body: JSON.stringify(body) });
const at = (id: string) => ({ params: Promise.resolve({ id }) });
const tea = { name: "Teh Tarik", price: 15_000, isPbjt: true };

test("dagangan bisa ditambah, dibaca, diubah, lalu dihapus", async () => {
  const created = await POST(send(tea), {});
  expect(created.status).toBe(201);
  const { id } = (await created.json()).data;

  expect((await PUT(send({ ...tea, price: 18_000 }), at(id))).status).toBe(200);
  expect((await (await GET(send({}), at(id))).json()).data.price).toBe(18_000);

  expect((await DELETE(send({}), at(id))).status).toBe(204);
  expect((await GET(send({}), at(id))).status).toBe(404);
  expect((await DELETE(send({}), at(id))).status).toBe(404);
});

test("isian salah ditolak dan tidak tersimpan", async () => {
  const before = (await (await LIST(send({}), {})).json()).data.length;
  const response = await POST(send({ name: " ", price: -1, isPbjt: "ya" }), {});
  expect(response.status).toBe(422);
  expect(Object.keys((await response.json()).error.fields)).toEqual(["name", "price", "isPbjt"]);
  expect((await POST(new Request("http://test", { method: "POST", body: "{" }), {})).status).toBe(
    400,
  );
  expect((await putBusiness(send({ name: "" }), {})).status).toBe(422);
  expect((await putChat(send({ title: " " }), at("a"))).status).toBe(422);
  expect((await (await LIST(send({}), {})).json()).data).toHaveLength(before);
});

test("semua API usaha menolak permintaan tanpa login", async () => {
  const requests = [
    () => LIST(send({}), {}),
    () => POST(send(tea), {}),
    () => GET(send({}), at("PRD-1")),
    () => PUT(send(tea), at("PRD-1")),
    () => DELETE(send({}), at("PRD-1")),
    () => getBusiness(send({}), {}),
    () => putBusiness(send({}), {}),
    () => postOnboarding(send({}), {}),
    () => putChat(send({ title: "Pajak" }), at("a")),
    () => deleteChat(send({}), at("a")),
    () => SELL(send({}), {}),
    () => IMPORT(send({}), {}),
  ];
  for (const request of requests) {
    vi.mocked(getSession).mockResolvedValueOnce(null);
    expect((await request()).status).toBe(401);
  }
});

test("total penjualan dihitung server dan masuk rekap", async () => {
  const before = (await getSales()).recent.length;
  const items = [
    { productId: "PRD-2", qty: 3 },
    { productId: "PRD-3", qty: 1 },
  ];
  const response = await SELL(send({ method: "Tunai", items }), {});
  expect(response.status).toBe(201);
  const { data } = await response.json();
  expect(data).toMatchObject({
    items: "3 Nasi Goreng, 1 Biji Kopi 200 gr",
    total: 181_000,
    isPbjt: true,
  });
  expect((await getSales()).recent[0]).toEqual(data);
  expect((await getSales()).recent).toHaveLength(before + 1);
});

test("penjualan yang tidak lengkap atau membawa harga sendiri ditolak", async () => {
  const before = (await getSales()).recent.length;
  const item = { productId: "PRD-1", qty: 1 };
  const bodies = [
    { items: [item] },
    { method: "QRIS", items: [] },
    { method: "QRIS", items: [{ ...item, qty: 0 }] },
    { method: "QRIS", items: [{ ...item, qty: 1.5 }] },
    { method: "QRIS", items: [{ ...item, price: 1 }] },
    { method: "QRIS", items: [item, { productId: "PRD-tidak-ada", qty: 1 }] },
  ];
  for (const body of bodies) expect((await SELL(send(body), {})).status).toBe(422);
  expect((await getSales()).recent).toHaveLength(before);
});
