import Peep from "@/components/atoms/peep";
import cn from "@/lib/cn";
import problems from "../data/problems";
import Highlight from "./highlight";
import SectionHeading from "./section-heading";

const LIGHT = ["bg-card", "bg-chart-1", "text-black [--block:var(--chart-1)]"];
const DARK = [
  "bg-primary text-white",
  "bg-chart-2",
  "text-black [--block:var(--card)]",
];
const TONES = [LIGHT, DARK, LIGHT];

export default function ProblemSection() {
  return (
    <section aria-labelledby="masalah" className="page-gutter py-24 lg:py-36">
      <SectionHeading
        id="masalah"
        title="Pajak bikin bingung?"
        className="text-center"
      />
      <ul className="mt-12 grid gap-3 lg:mt-16 lg:grid-cols-3 lg:gap-5">
        {problems.map(({ before, highlight, peep }, index) => {
          const [card, circle, block] = TONES[index];
          return (
            <li
              key={peep}
              data-counter
              className={cn(
                "relative h-[26rem] overflow-clip rounded-3xl p-7 lg:h-[30rem] lg:rounded-[2.5rem] lg:p-9",
                card,
              )}
            >
              <div
                className={cn(
                  "absolute -bottom-[32%] left-1/2 aspect-square w-[86%] -translate-x-1/2 rounded-full",
                  circle,
                )}
              />
              <p className="relative text-3xl leading-[1.2] font-semibold tracking-tight lg:text-4xl lg:leading-[1.2]">
                {before}
                <br />
                <Highlight className={block}>{highlight}</Highlight>
              </p>
              <Peep
                name={peep}
                className="absolute bottom-0 left-1/2 h-60 w-auto -translate-x-1/2 lg:h-72"
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
