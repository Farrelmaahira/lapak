import { Suspense } from "react";
import AppHeader from "@/components/organisms/app-header";
import AppSidebar from "@/components/organisms/app-sidebar";
import SkipLink from "@/components/molecules/skip-link";
import SidebarInset from "@/components/ui/sidebar/sidebar-inset";
import SidebarProvider from "@/components/ui/sidebar/sidebar-provider";
import BendaharaSection from "@/features/agent/components/bendahara-section";
import DecisionsProvider from "@/features/agent/components/decisions-provider";

interface DashboardTemplateProps {
  children: React.ReactNode;
}

export default function DashboardTemplate({
  children,
}: DashboardTemplateProps) {
  return (
    <SidebarProvider>
      <SkipLink targetId="main-content" />
      <AppSidebar />
      <SidebarInset
        id="main-content"
        tabIndex={-1}
        className="min-w-0 scroll-mt-16"
      >
        <DecisionsProvider>
          <AppHeader />
          {children}
          <Suspense>
            <BendaharaSection />
          </Suspense>
        </DecisionsProvider>
      </SidebarInset>
    </SidebarProvider>
  );
}
