import Image from "next/image";
import cn from "@/lib/cn";

const FOODS = {
  "piring-nasi": [900, 825],
  "kopi-susu": [489, 900],
};

// Ikon 3D dari 3dicons (CC0), diambil dari Figma Community.
const OBJECTS = {
  koin: [722, 777],
  berkas: [783, 794],
  lembar: [843, 840],
};

// Kemiringan gelas sudah diatur di tempat pemakaiannya, jadi tidak ikut berputar.
const SPINS: Partial<Record<string, number>> = {
  "piring-nasi": 50,
  "kopi-susu": 0,
};

const SIZES = { ...FOODS, ...OBJECTS };

interface CutoutProps {
  name: keyof typeof SIZES;
  className?: string;
  loading?: "eager" | "lazy";
}

/** Benda tanpa latar, murni hiasan. Piring berputar saat digulir, benda 3D cuma miring sedikit. */
export default function Cutout({ name, className, loading }: CutoutProps) {
  const [width, height] = SIZES[name];
  const isFood = name in FOODS;
  return (
    <Image
      data-spin={SPINS[name] ?? 9}
      src={`/${isFood ? "photos" : "objek"}/${name}.webp`}
      width={width}
      height={height}
      sizes="(min-width: 1024px) 26rem, 50vw"
      alt=""
      loading={loading}
      className={cn("pointer-events-none h-auto", className)}
    />
  );
}
