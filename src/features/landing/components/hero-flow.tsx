import Image from "next/image";

/** Latar abstrak yang menetap di layar selama induknya digulir, lalu memudar di ujung bawah induk. */
export default function HeroFlow() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0">
      <div className="sticky top-0 h-lvh">
        <Image
          src="/latar/kain.webp"
          alt=""
          fill
          unoptimized
          preload
          className="object-cover object-top max-lg:object-[76%_0%]"
        />
        <div className="film-grain absolute inset-0" />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[60svh] bg-linear-to-t from-background to-transparent" />
    </div>
  );
}
