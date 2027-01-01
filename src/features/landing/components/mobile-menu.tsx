"use client";

import { useState } from "react";
import Link from "next/link";
import Icons from "@/components/icons";
import ArrowLink from "@/components/molecules/arrow-link";
import Wordmark from "@/components/molecules/wordmark";
import Button from "@/components/ui/button/button";
import buttonVariants from "@/components/ui/button/button-variants";
import Sheet from "@/components/ui/sheet/sheet";
import SheetContent from "@/components/ui/sheet/sheet-content";
import SheetTitle from "@/components/ui/sheet/sheet-title";
import SheetTrigger from "@/components/ui/sheet/sheet-trigger";
import { DEMO_HREF, LOGIN_HREF, navEntries } from "../data/links";

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="-mr-2.5 size-11 hover:bg-transparent hover:opacity-60 aria-expanded:bg-transparent lg:hidden"
          />
        }
        aria-label="Buka menu"
      >
        <Icons.menu aria-hidden className="size-6" />
      </SheetTrigger>
      <SheetContent
        className="data-[side=right]:w-full data-[side=right]:border-0 p-6 *:data-[slot=sheet-close]:top-5.5"
        data-lenis-prevent
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <div className="-mt-1.5 flex">
          <Wordmark onClick={() => setIsOpen(false)} />
        </div>
        <nav aria-label="Menu ponsel" className="mt-6 flex flex-col">
          {navEntries.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              scroll={false}
              onClick={() => setIsOpen(false)}
              className="text-display-md rounded-lg py-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto grid gap-3">
          <Link
            href={LOGIN_HREF}
            className={buttonVariants({ variant: "secondary", size: "lg" })}
          >
            Masuk
          </Link>
          <ArrowLink href={DEMO_HREF} size="lg">
            Akun Demo
          </ArrowLink>
        </div>
      </SheetContent>
    </Sheet>
  );
}
