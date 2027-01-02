"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icons from "@/components/icons";
import Breadcrumb from "@/components/ui/breadcrumb/breadcrumb";
import BreadcrumbItem from "@/components/ui/breadcrumb/breadcrumb-item";
import BreadcrumbLink from "@/components/ui/breadcrumb/breadcrumb-link";
import BreadcrumbList from "@/components/ui/breadcrumb/breadcrumb-list";
import BreadcrumbPage from "@/components/ui/breadcrumb/breadcrumb-page";
import BreadcrumbSeparator from "@/components/ui/breadcrumb/breadcrumb-separator";
import findPage from "@/config/find-page";
import pages from "@/config/pages";

const ACTIONS: Record<string, string> = {
  new: "Tambah",
  edit: "Ubah",
  delete: "Hapus",
  import: "Impor",
};

export default function PageBreadcrumb() {
  const pathname = usePathname();
  const { href, menu } = findPage(pathname);
  const action = pathname.startsWith(`${pages.ask.href}/`)
    ? "Obrolan"
    : ACTIONS[pathname.split("/").at(-1) ?? ""];
  return (
    <Breadcrumb>
      <BreadcrumbList className="flex-nowrap font-medium whitespace-nowrap sm:gap-2">
        <BreadcrumbItem className="hidden md:block">Lapak</BreadcrumbItem>
        <BreadcrumbSeparator className="hidden md:block">
          <Icons.slash />
        </BreadcrumbSeparator>
        {action && (
          <>
            <BreadcrumbItem className="max-[23rem]:hidden">
              <BreadcrumbLink render={<Link href={href} />}>{menu}</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="max-[23rem]:hidden">
              <Icons.slash />
            </BreadcrumbSeparator>
          </>
        )}
        <BreadcrumbItem>
          <BreadcrumbPage>{action ?? menu}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
