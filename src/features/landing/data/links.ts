import pages from "@/config/pages";
import type { NavEntry } from "../types";

export const DEMO_HREF = pages.home.href;
export const LOGIN_HREF = "/login";

export const navEntries: NavEntry[] = [
  { label: "Beranda", href: "/#beranda" },
  { label: "Cara Kerja", href: "/#cara-kerja" },
  { label: "Fitur", href: "/#fitur" },
  { label: "FAQ", href: "/#faq" },
];
