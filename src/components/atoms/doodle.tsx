import Image from "next/image";
import cn from "@/lib/cn";

export type DoodleName =
  | "chilling"
  | "clumsy"
  | "coffee"
  | "dancing"
  | "float"
  | "ice-cream"
  | "laying"
  | "meditating"
  | "plant"
  | "reading"
  | "reading-side"
  | "running"
  | "selfie"
  | "sitting"
  | "sitting-reading"
  | "strolling"
  | "unboxing"
  | "zombieing";

interface DoodleProps {
  name: DoodleName;
  className?: string;
}

/** Adegan Open Doodles di lingkaran kuning. Kulitnya tembus, jadi latar kuningnya wajib ada. */
export default function Doodle({ name, className }: DoodleProps) {
  return (
    <Image
      src={`/doodles/${name}.webp`}
      width={240}
      height={240}
      alt=""
      loading="eager"
      className={cn("rounded-full bg-chart-1", className)}
    />
  );
}
