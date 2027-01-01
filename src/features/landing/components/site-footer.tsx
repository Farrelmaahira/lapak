import NavLink from "@/components/molecules/nav-link";
import Wordmark from "@/components/molecules/wordmark";
import { DEMO_HREF, LOGIN_HREF, navEntries } from "../data/links";

const entries = [
  ...navEntries,
  { label: "Masuk", href: LOGIN_HREF },
  { label: "Coba akun demo", href: DEMO_HREF },
];

/** Kelas `dark` membuat tautan, hover, dan ring fokusnya memakai token gelap di atas hitam. */
export default function SiteFooter() {
  return (
    <footer className="dark page-gutter flex flex-col items-center gap-7 rounded-t-[2.5rem] bg-black pt-16 pb-14 text-center text-foreground lg:rounded-t-[4rem] lg:pt-24 lg:pb-20">
      <div className="origin-bottom scale-150">
        <Wordmark />
      </div>
      <nav aria-label="Menu bawah">
        <ul className="flex flex-wrap justify-center gap-x-1">
          {entries.map(({ label, href }) => (
            <li key={label}>
              <NavLink href={href}>{label}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <p className="text-muted-foreground">
        Catatan jualan dan pajak buat UMKM Indonesia.
      </p>
    </footer>
  );
}
