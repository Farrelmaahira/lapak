import type { Product } from "@/features/products/schema";

const products: Product[] = [
  {
    id: "PRD-1",
    name: "Kopi Susu Senja",
    price: 22_000,
    isPbjt: true,
    revenue: 13_640_000,
    previousRevenue: 12_540_000,
  },
  {
    id: "PRD-2",
    name: "Nasi Goreng",
    price: 32_000,
    isPbjt: true,
    revenue: 9_920_000,
    previousRevenue: 9_280_000,
  },
  {
    id: "PRD-3",
    name: "Biji Kopi 200 gr",
    price: 85_000,
    isPbjt: false,
    revenue: 7_310_000,
    previousRevenue: 6_460_000,
  },
  {
    id: "PRD-4",
    name: "Mie Goreng Telur",
    price: 24_000,
    isPbjt: true,
    revenue: 6_720_000,
    previousRevenue: 6_960_000,
  },
  {
    id: "PRD-5",
    name: "Americano",
    price: 18_000,
    isPbjt: true,
    revenue: 6_300_000,
    previousRevenue: 5_940_000,
  },
  {
    id: "PRD-6",
    name: "Tumbler Senja",
    price: 120_000,
    isPbjt: false,
    revenue: 5_400_000,
    previousRevenue: 4_200_000,
  },
  {
    id: "PRD-7",
    name: "Roti Bakar Cokelat",
    price: 20_000,
    isPbjt: true,
    revenue: 4_800_000,
    previousRevenue: 5_000_000,
  },
  {
    id: "PRD-8",
    name: "Es Teh Leci",
    price: 16_000,
    isPbjt: true,
    revenue: 4_320_000,
    previousRevenue: 4_520_000,
  },
];

export default products;
