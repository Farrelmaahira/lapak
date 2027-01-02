import { beforeEach, expect, it, vi } from "vitest";
import createNotificationStore from "./create-notification-store";

const saved = new Map<string, string>();
const at = "2027-01-02T08:00:00.000Z";
const note = {
  title: "Dagangan disimpan",
  description: "Kopi.",
  at,
  isError: false,
};

beforeEach(() => {
  saved.clear();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => saved.get(key) ?? null,
    setItem: (key: string, value: string) => saved.set(key, value),
  });
});

it("memisahkan notifikasi tiap akun", () => {
  const store = createNotificationStore();
  store.add(note);
  expect(saved.size).toBe(0);
  store.open("sari");
  store.add(note);
  expect(store.getSnapshot()).toMatchObject([{ ...note, isRead: false }]);
  store.open("budi");
  expect(store.getSnapshot()).toEqual([]);
  store.open("sari");
  expect(store.getSnapshot()).toHaveLength(1);
});

it("tidak menggandakan kabar yang sama dan menyimpan 30 terbaru", () => {
  const store = createNotificationStore();
  store.open("sari");
  store.add(note);
  store.add(note);
  expect(store.getSnapshot()).toHaveLength(1);
  for (let index = 0; index < 40; index++)
    store.add({ ...note, title: `Kabar ${index}` });
  expect(store.getSnapshot()).toHaveLength(30);
  expect(store.getSnapshot()?.[0].title).toBe("Kabar 39");
});

it("menandai semua sudah dibaca", () => {
  const store = createNotificationStore();
  store.open("sari");
  store.add(note);
  store.markAllRead();
  expect(store.getSnapshot()?.[0].isRead).toBe(true);
});

it("mengabaikan simpanan yang rusak", () => {
  saved.set("lapak:notifikasi:sari", "{rusak");
  const store = createNotificationStore();
  store.open("sari");
  expect(store.getSnapshot()).toEqual([]);
});

it("menghapus semua, dan kabar masuk yang lama tidak kembali", () => {
  const store = createNotificationStore();
  store.open("sari");
  store.add(note);
  vi.useFakeTimers({ now: new Date("2027-01-02T09:00:00.000Z") });
  store.clear();
  vi.useRealTimers();
  expect(store.getSnapshot()).toEqual([]);
  store.open("sari");
  store.add(note);
  expect(store.getSnapshot()).toEqual([]);
  store.add({ ...note, at: "2027-01-02T10:00:00.000Z" });
  expect(store.getSnapshot()).toHaveLength(1);
});

it("tidak memunculkan lagi kabar lama yang sudah tergeser", () => {
  const store = createNotificationStore();
  store.open("sari");
  for (let index = 10; index < 40; index++) {
    store.add({ ...note, at: `2027-01-03T08:00:${index}.000Z` });
  }
  store.add(note);
  expect(store.getSnapshot()).toHaveLength(30);
  expect(store.getSnapshot()?.some(({ at }) => at === note.at)).toBe(false);
});
