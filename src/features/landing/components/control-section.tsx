import Photo from "@/components/atoms/photo";
import CircleLink from "@/components/molecules/circle-link";
import type { TaxBill } from "@/features/tax/types";
import { DEMO_HREF } from "../data/links";
import ApprovalDemo from "./approval-demo";
import SectionHeading from "./section-heading";

interface ControlSectionProps {
  bill: TaxBill;
}

export default function ControlSection({ bill }: ControlSectionProps) {
  return (
    <section
      aria-labelledby="kendali"
      className="page-gutter relative grid grid-cols-1 items-center gap-12 bg-primary py-24 text-white lg:min-h-[44rem] lg:grid-cols-12 lg:gap-6"
    >
      <Photo
        name="mangkok"
        alt="Penjual menyiapkan semangkuk mi di mangkok ayam jago"
        className="max-lg:object-[38%_50%]"
        shade="bg-linear-to-t from-black/80 to-black/55"
      />
      <div className="relative flex flex-col lg:order-2 lg:col-span-5 lg:col-start-8">
        <SectionHeading
          id="kendali"
          title={
            <>
              Kendali penuhnya
              <br />
              di kamu.
            </>
          }
        />
        <p className="mt-5 text-xl leading-snug text-pretty">
          Nggak ada yang final tanpa persetujuanmu.
        </p>
        <CircleLink href={DEMO_HREF} tone="amber" className="mt-9">
          Coba akun demo
        </CircleLink>
      </div>
      <div className="relative lg:col-span-6">
        <ApprovalDemo bill={bill} />
      </div>
    </section>
  );
}
