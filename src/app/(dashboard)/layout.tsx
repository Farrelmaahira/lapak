import DashboardTemplate from "@/components/templates/dashboard-template";

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return <DashboardTemplate>{children}</DashboardTemplate>;
}
