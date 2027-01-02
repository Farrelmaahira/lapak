"use client";

import Link from "next/link";
import Icons from "@/components/icons";
import Button from "@/components/ui/button/button";
import buttonVariants from "@/components/ui/button/button-variants";
import pages from "@/config/pages";
import useBendahara from "../hooks/use-bendahara";

export default function BendaharaActions() {
  const { isBusy, startNew } = useBendahara();
  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Obrolan baru"
        title="Obrolan baru"
        disabled={isBusy}
        onClick={startNew}
      >
        <Icons.add aria-hidden />
      </Button>
      <Link
        href={pages.ask.href}
        aria-label="Semua obrolan"
        title="Semua obrolan"
        className={buttonVariants({ variant: "ghost", size: "icon" })}
      >
        <Icons.history aria-hidden />
      </Link>
    </>
  );
}
