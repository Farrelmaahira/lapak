import DashboardTemplate from "@/components/templates/dashboard-template";
import ThemeProvider from "@/components/theme-provider";
import Toaster from "@/components/ui/sonner/toaster";

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <ThemeProvider>
      <DashboardTemplate>{children}</DashboardTemplate>
      <Toaster />
    </ThemeProvider>
  );
}
