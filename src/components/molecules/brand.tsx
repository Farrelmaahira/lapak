import Link from "next/link";
import Icons from "@/components/icons";
import SidebarMenuButton from "@/components/ui/sidebar/sidebar-menu-button";
import pages from "@/config/pages";

export default function Brand() {
  return (
    <SidebarMenuButton
      size="lg"
      render={<Link href={pages.home.href} aria-label="LAPAK, ke beranda" />}
    >
      <div className="flex aspect-square size-10 shrink-0 items-center justify-center text-sidebar-foreground">
        <Icons.app className="size-8!" aria-hidden />
      </div>
      <span className="flex-1 truncate text-lg font-semibold group-data-[collapsible=icon]:hidden">
        LAPAK
      </span>
    </SidebarMenuButton>
  );
}
