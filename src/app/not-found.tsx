import type { Metadata } from "next";
import Peep from "@/components/atoms/peep";
import ArrowLink from "@/components/molecules/arrow-link";

export const metadata: Metadata = { title: "Halaman nggak ketemu" };

export default function NotFound() {
  return (
    <main className="page-gutter flex min-h-svh flex-col justify-end overflow-x-clip pt-20">
      <h1 className="text-display-2xl max-w-[12ch]">Lho, kok kosong?</h1>
      <p className="mt-5 max-w-[34ch] text-xl">
        Halaman ini nggak ada. Mungkin alamatnya salah ketik atau sudah pindah lapak.
      </p>
      <ArrowLink href="/" size="lg" className="mt-7 self-start">
        Ke halaman utama
      </ArrowLink>
      <Peep
        name="shrugging"
        loading="eager"
        className="mt-6 h-64 w-auto self-end lg:-mt-24 lg:h-[28rem]"
      />
    </main>
  );
}
