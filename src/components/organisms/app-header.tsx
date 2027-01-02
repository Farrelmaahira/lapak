import { Suspense } from "react";
import PageBreadcrumb from "@/components/molecules/page-breadcrumb";
import ThemeToggle from "@/components/molecules/theme-toggle";
import SidebarTrigger from "@/components/ui/sidebar/sidebar-trigger";
import Skeleton from "@/components/ui/skeleton/skeleton";
import NotificationSection from "@/features/notifications/components/notification-section";
import SearchBar from "@/features/search/components/search-bar";
import SearchBox from "@/features/search/components/search-box";

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-20 flex h-[4.5rem] shrink-0 items-center justify-between gap-3 bg-background/60 px-4 backdrop-blur-md md:px-6">
      <div className="flex min-w-0 items-center gap-4">
        <SidebarTrigger className="bevel size-10 border border-border bg-card" />
        <Suspense>
          <PageBreadcrumb />
        </Suspense>
      </div>
      <div className="flex shrink-0 gap-2">
        <Suspense fallback={<SearchBox products={[]} />}>
          <SearchBar />
        </Suspense>
        <Suspense fallback={<Skeleton className="size-11 rounded-full" />}>
          <NotificationSection />
        </Suspense>
        <ThemeToggle />
      </div>
    </header>
  );
}
