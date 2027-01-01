import Image from "next/image";
import Photo from "@/components/atoms/photo";
import Icons from "@/components/icons";
import Wordmark from "@/components/molecules/wordmark";

/** Panel foto resto dengan tangan memegang LAPAK. Di bawah `lg` tinggal foto, logo, dan judulnya. */
export default function AuthShowcase() {
  return (
    <aside
      aria-label="Tentang LAPAK"
      className="relative flex h-68 flex-col justify-between overflow-clip px-(--page-gutter) pt-5 pb-15 text-white sm:h-104 sm:pt-8 sm:pb-20 lg:sticky lg:top-3 lg:m-3 lg:h-[calc(100svh-1.5rem)] lg:rounded-[2.25rem] lg:p-[clamp(1.5rem,2.6vw,3.5rem)]"
    >
      <Photo
        name="resto"
        sizes="(min-width: 1024px) 50vw, 100vw"
        preload
        className="max-lg:object-[50%_62%]"
        shade="bg-linear-to-t from-black/85 via-black/35 to-black/45"
      />
      <Image
        src="/mockups/ponsel-di-tangan.webp"
        alt=""
        width={1500}
        height={1370}
        sizes="52vw"
        className="paper-settle absolute top-[13%] -right-[3%] h-auto w-[min(104%,70svh)] max-w-none max-lg:hidden"
      />
      <div className="relative flex items-center justify-between">
        <Wordmark />
        <p className="flex items-center gap-2.5 rounded-full bg-white py-1.5 pr-5 pl-1.5 font-semibold whitespace-nowrap text-black max-sm:hidden">
          <span className="grid size-8 place-items-center rounded-full bg-chart-1">
            <Icons.robot aria-hidden className="size-5" />
          </span>
          Dibantu Bendahara kamu
        </p>
      </div>
      <p className="text-display-md relative font-bold">
        Resto ramai,
        <br />
        pajak tetap rapi.
      </p>
    </aside>
  );
}
