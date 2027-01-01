import ThemeProvider from "@/components/theme-provider";

export default function MarketingLayout({ children }: LayoutProps<"/">) {
  return <ThemeProvider forcedTheme="light">{children}</ThemeProvider>;
}
