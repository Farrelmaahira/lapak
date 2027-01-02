import type { FieldKey, ImportField } from "./types";

/** Kolom LAPAK, sekaligus urutan kolom di template. */
const IMPORT_FIELDS: Record<FieldKey, ImportField> = {
  date: {
    label: "Tanggal",
    isRequired: true,
    aliases: ["tanggal", "tgl", "tanggal transaksi", "waktu", "waktu transaksi", "date", "order date", "transaction date", "created at", "datetime", "date time"],
  },
  time: {
    label: "Jam",
    isRequired: false,
    aliases: ["jam", "jam transaksi", "waktu", "time", "order time", "transaction time"],
  },
  receipt: {
    label: "Nomor transaksi",
    isRequired: true,
    aliases: ["nomor transaksi", "no transaksi", "id transaksi", "kode transaksi", "nomor struk", "no struk", "no nota", "nomor nota", "receipt number", "receipt no", "receipt", "invoice", "invoice number", "invoice no", "transaction id", "order id", "order number", "bill number", "bill no"],
  },
  product: {
    label: "Menu",
    isRequired: true,
    aliases: ["menu", "nama menu", "produk", "nama produk", "barang", "nama barang", "item", "nama item", "item name", "items", "product", "product name", "menu name"],
  },
  qty: {
    label: "Jumlah",
    isRequired: true,
    aliases: ["jumlah", "jml", "qty", "kuantitas", "quantity", "qty sold", "jumlah terjual", "item sold"],
  },
  price: {
    label: "Harga satuan",
    isRequired: false,
    aliases: ["harga satuan", "harga", "harga jual", "price", "unit price", "item price", "selling price"],
  },
  lineTotal: {
    label: "Total per menu",
    isRequired: false,
    aliases: ["total per menu", "gross sales", "subtotal", "sub total", "total harga", "penjualan kotor", "line total", "gross amount"],
  },
  discount: {
    label: "Diskon per menu",
    isRequired: false,
    aliases: ["diskon per menu", "diskon", "potongan", "discount", "discounts", "item discount"],
  },
  method: {
    label: "Cara bayar",
    isRequired: true,
    aliases: ["cara bayar", "metode pembayaran", "metode bayar", "jenis pembayaran", "pembayaran", "payment method", "payment type", "payment", "tender"],
  },
};

export default IMPORT_FIELDS;
