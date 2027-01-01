import Link from "next/link";
import LogoMark from "@/components/atoms/logo-mark";
import SidebarMenuButton from "@/components/ui/sidebar/sidebar-menu-button";
import pages from "@/config/pages";

export default function Brand() {
  return (
    <SidebarMenuButton
      size="lg"
      render={<Link href={pages.home.href} aria-label="LAPAK, ke beranda" />}
    >
      <div className="flex aspect-square size-10 shrink-0 items-center justify-center text-sidebar-foreground">
        <LogoMark className="size-7!" />
      </div>
      <span className="flex-1 truncate text-lg font-semibold group-data-[collapsible=icon]:hidden">
        lapak
      </span>
    </SidebarMenuButton>
  );
}
