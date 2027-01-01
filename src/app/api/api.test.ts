import { expect, test } from "vitest";
import getDecisions from "@/features/agent/server/decisions.service";
import { PUT as putBusiness } from "./business/route";
import { DELETE, GET, PUT } from "./products/[id]/route";
import { GET as LIST, POST } from "./products/route";
import { POST as DECIDE } from "./tasks/[id]/approve/route";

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
  expect((await (await LIST(send({}), {})).json()).data).toHaveLength(before);
});

test("keputusan masuk riwayat dan tidak bisa dua kali", async () => {
  const change = () => DECIDE(send({ kind: "changed", amount: 300_000 }), at("TGS-31"));
  expect((await change()).status).toBe(200);
  expect((await getDecisions())[0]).toMatchObject({
    kind: "changed",
    title: "Siapkan PPh Final Desember",
  });
  expect((await change()).status).toBe(404);
});

test("tugas tanpa nominal tidak bisa diubah nominalnya", async () => {
  expect((await DECIDE(send({ kind: "changed", amount: 1 }), at("TGS-33"))).status).toBe(422);
});
