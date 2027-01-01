import Image from "next/image";
import Icons from "@/components/icons";
import CircleLink from "@/components/molecules/circle-link";
import { DEMO_HREF } from "../data/links";
import HeroObjects from "./hero-objects";

const LINE = "block overflow-clip pb-[0.22em]";
const wait = (seconds: number) =>
  ({ "--delay": `${seconds}s` }) as React.CSSProperties;

export default function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative -mt-20 overflow-x-clip text-black lg:flex lg:min-h-[max(38rem,100svh)] lg:items-center"
    >
      <div className="page-gutter relative z-10 pt-28 lg:pt-20">
        <p className="mb-5 flex w-fit items-center gap-2.5 rounded-full bg-black py-1.5 pr-5 pl-1.5 text-base font-semibold text-white lg:mb-7 lg:text-lg">
          <span className="grid size-8 place-items-center rounded-full bg-chart-1 text-black lg:size-9">
            <Icons.robot aria-hidden className="size-5 lg:size-6" />
          </span>
          Dibantu Bendahara kamu
        </p>
        <h1 className="text-display-lg font-bold whitespace-nowrap max-lg:text-[min(6rem,10.2vw)] lg:text-[5.2vw]">
          <span className={LINE}>
            <span className="line-rise block">Hitung pajak usaha </span>
          </span>
          <span className={LINE}>
            <span className="line-rise block" style={wait(0.09)}>
              <span className="inline-block rounded-[0.18em] bg-black px-[0.14em] pb-[0.1em] text-chart-1">
                tanpa sakit kepala.
              </span>
            </span>
          </span>
        </h1>
        <p className="mt-5 text-xl leading-snug font-medium text-pretty max-sm:text-[4.7vw] lg:mt-7 lg:text-2xl xl:text-[clamp(1.6rem,2vw,2.6rem)]">
          Catat penjualan, draf pajak tersusun.
          <br />
          Cukup periksa, lalu setujui.
        </p>
        <CircleLink href={DEMO_HREF} className="mt-8 lg:mt-10">
          Akun Demo
        </CircleLink>
      </div>
      <div className="relative mt-12 ml-[6%] w-[112%] max-w-[46rem] pb-8 lg:absolute lg:-right-[3vw] lg:bottom-0 lg:mt-0 lg:ml-0 lg:w-[min(50vw,91svh)] lg:max-w-none lg:pb-[3svh] xl:w-[min(50vw,91svh)]">
        <div data-hand>
          <Image
            src="/mockups/ponsel-di-tangan.webp"
            alt="Tangan memegang ponsel berisi hitungan pajak Desember di LAPAK, menunggu disetujui"
            width={1500}
            height={1370}
            preload
            sizes="(min-width: 1024px) 52vw, 112vw"
            className="paper-settle h-auto w-full"
            style={wait(0.1)}
          />
        </div>
        <HeroObjects />
      </div>
    </section>
  );
}
