const PHOTOS: Record<string, string> = {
  "Kopi Susu": "menu-kopi-susu",
  "Nasi Goreng": "menu-nasi-goreng",
  Americano: "menu-americano",
  "Mie Goreng": "menu-mie-goreng",
  "Biji Kopi": "menu-biji-kopi",
};

/** Foto kecil untuk satu jualan, dicari dari nama menunya. */
export default function findMenuPhoto(items: string) {
  const menu = Object.keys(PHOTOS).find((name) => items.includes(name));
  return menu && `/photos/${PHOTOS[menu]}.jpg`;
}
