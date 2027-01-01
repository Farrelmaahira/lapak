import ThemeProvider from "@/components/theme-provider";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <ThemeProvider>
      <main>{children}</main>
    </ThemeProvider>
  );
}
