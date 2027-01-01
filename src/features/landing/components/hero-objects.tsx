import Cutout from "@/components/atoms/cutout";

const wait = (seconds: number) =>
  ({ "--delay": `${seconds}s` }) as React.CSSProperties;

/** Berkas, koin, dan lembar pajak di sekeliling ponsel. Letaknya ikut ukuran ponsel. */
export default function HeroObjects() {
  return (
    <>
      <div data-idle className="absolute bottom-[3%] left-[1%] w-[29%]">
        <div className="paper-settle" style={wait(0.3)}>
          <Cutout name="berkas" loading="eager" className="w-full" />
        </div>
      </div>
      <div
        data-idle
        className="absolute top-[1%] right-[22%] w-[14%] lg:max-xl:hidden xl:top-[3%] xl:right-auto xl:-left-[9%] xl:w-[11%]"
      >
        <div className="paper-settle" style={wait(0.4)}>
          <Cutout name="koin" loading="eager" className="w-full" />
        </div>
      </div>
      <div
        data-idle
        className="absolute max-lg:hidden lg:top-[3%] lg:right-[11%] lg:w-[26%]"
      >
        <div className="paper-settle" style={wait(0.45)}>
          <Cutout name="lembar" loading="eager" className="w-full" />
        </div>
      </div>
    </>
  );
}
