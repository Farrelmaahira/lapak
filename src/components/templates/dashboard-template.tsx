import AppHeader from "@/components/organisms/app-header";
import AppSidebar from "@/components/organisms/app-sidebar";
import SidebarInset from "@/components/ui/sidebar/sidebar-inset";
import SidebarProvider from "@/components/ui/sidebar/sidebar-provider";

interface DashboardTemplateProps {
  children: React.ReactNode;
}

export default function DashboardTemplate({
  children,
}: DashboardTemplateProps) {
  return (
    <SidebarProvider>
      <a
        href="#main-content"
        className="sr-only rounded-md bg-background px-3 py-2 text-sm font-medium ring-ring focus:not-sr-only focus:absolute focus:start-2 focus:top-2 focus:z-50 focus:ring-2"
      >
        Lewati ke isi halaman
      </a>
      <AppSidebar />
      <SidebarInset
        id="main-content"
        tabIndex={-1}
        className="min-w-0 scroll-mt-16"
      >
        <AppHeader />
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
