import Image from "next/image";
import Cutout from "@/components/atoms/cutout";
import CircleLink from "@/components/molecules/circle-link";
import LaptopFrame from "@/components/molecules/laptop-frame";
import { DEMO_HREF } from "../data/links";

export default function ClosingSection() {
  return (
    <section aria-labelledby="penutup" className="page-gutter pb-20 lg:pb-28">
      <div className="relative flex h-[32rem] flex-col overflow-clip rounded-3xl bg-chart-1 p-7 pt-12 text-black lg:h-[clamp(26rem,39vw,44rem)] lg:justify-center lg:rounded-[2.5rem] lg:p-16">
        <h2
          id="penutup"
          data-split
          className="text-display-lg relative z-10 max-lg:text-[min(4rem,7vw)] lg:text-[3.9vw]"
        >
          Angkanya kami jagain.
          <br />
          Kamu masak aja.
        </h2>
        <CircleLink
          href={DEMO_HREF}
          tone="blackOnAmber"
          className="relative z-10 mt-9"
        >
          Akun Demo
        </CircleLink>
        <div className="absolute -right-[12%] -bottom-[24%] aspect-square w-[110%] rounded-full bg-white/30 lg:top-1/2 lg:right-[1%] lg:bottom-auto lg:w-[49%] lg:-translate-y-1/2" />
        <LaptopFrame className="absolute -right-[4%] bottom-[10%] w-[108%] lg:right-[1%] lg:bottom-auto lg:w-[49%]">
          <Image
            src="/mockups/laptop-tax.png"
            alt="Halaman Pajak di LAPAK: PPh Final, PBJT, dan grafik omzet terkumpul tahun ini"
            fill
            sizes="(min-width: 1024px) 44vw, 90vw"
            className="object-cover object-top"
          />
        </LaptopFrame>
        <Cutout
          name="koin"
          className="absolute right-[4%] bottom-[4%] w-[20%] lg:right-[2%] lg:bottom-[9%] lg:w-[8%]"
        />
      </div>
    </section>
  );
}
