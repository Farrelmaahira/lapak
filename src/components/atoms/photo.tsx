import Image from "next/image";
import cn from "@/lib/cn";

interface PhotoProps {
  name: string;
  alt?: string;
  sizes?: string;
  preload?: boolean;
  className?: string;
  /** Lapisan gelap di atas foto supaya tulisan putih tetap terbaca. */
  shade?: string;
}

/** Foto memenuhi induknya. Induk wajib `relative`. */
export default function Photo({ name, alt = "", sizes = "100vw", preload, className, shade }: PhotoProps) {
  return (
    <div className="absolute inset-0 overflow-clip rounded-[inherit]">
      <div data-photo className="absolute inset-0">
        <Image
          src={`/photos/${name}.jpg`}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className={cn("object-cover", className)}
        />
      </div>
      {shade && <div className={cn("absolute inset-0", shade)} />}
    </div>
  );
}
