import Image from "next/image";
import Cutout from "@/components/atoms/cutout";
import Icons from "@/components/icons";
import CircleLink from "@/components/molecules/circle-link";
import LaptopFrame from "@/components/molecules/laptop-frame";
import { DEMO_HREF } from "../data/links";
import SectionHeading from "./section-heading";

const POINTS = [
  "Tunai, QRIS, atau transfer.",
  "Omzet harian dan bulanan langsung kelihatan.",
];

export default function RecordSection() {
  return (
    <section
      aria-labelledby="catat"
      className="page-gutter grid items-center gap-12 py-24 lg:grid-cols-12 lg:gap-6 lg:py-36"
    >
      <div className="lg:col-span-5">
        <SectionHeading
          id="catat"
          title={
            <>
              Semua jualan kerekap
              <br />
              di satu tempat.
            </>
          }
        />
        <ul className="mt-7 grid gap-3 text-lg lg:text-xl">
          {POINTS.map((point) => (
            <li key={point} className="flex gap-3">
              <Icons.check aria-hidden className="mt-0.5 size-6 shrink-0" />
              {point}
            </li>
          ))}
        </ul>
        <CircleLink href={DEMO_HREF} className="mt-9">
          Lihat dasbornya
        </CircleLink>
      </div>
      <div className="relative mb-6 lg:col-span-7 lg:-mr-[3vw] lg:mb-0">
        <div data-settle>
          <LaptopFrame>
            <Image
              src="/mockups/laptop-sales.png"
              alt="Halaman Jualan di LAPAK: jualan hari ini, omzet bulan ini, dan rekap bulanan"
              fill
              sizes="(min-width: 1024px) 55vw, 90vw"
              className="object-cover object-top"
            />
          </LaptopFrame>
        </div>
        <Cutout
          name="piring-nasi"
          className="absolute -bottom-[11%] left-0 w-[27%]"
        />
        <div className="absolute -top-[13%] right-0 w-[14%] rotate-12">
          <Cutout name="kopi-susu" className="w-full" />
        </div>
      </div>
    </section>
  );
}
