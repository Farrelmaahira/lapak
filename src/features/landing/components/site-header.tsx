import ArrowLink from "@/components/molecules/arrow-link";
import NavLink from "@/components/molecules/nav-link";
import Wordmark from "@/components/molecules/wordmark";
import { DEMO_HREF, LOGIN_HREF, navEntries } from "../data/links";
import MobileMenu from "./mobile-menu";

export default function SiteHeader() {
  return (
    <header
      data-header
      className="header-surface page-gutter z-40 grid h-20 grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]"
    >
      <Wordmark />
      <nav aria-label="Menu utama" className="hidden gap-1 lg:flex">
        {navEntries.map(({ label, href }) => (
          <NavLink key={href} href={href}>
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="flex items-center justify-end gap-2">
        <div className="max-lg:hidden">
          <NavLink href={LOGIN_HREF}>Masuk</NavLink>
        </div>
        <ArrowLink href={DEMO_HREF} className="max-sm:hidden">
          Demo
        </ArrowLink>
        <MobileMenu />
      </div>
    </header>
  );
}
