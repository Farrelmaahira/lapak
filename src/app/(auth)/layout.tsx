import ThemeProvider from "@/components/theme-provider";
import AuthShowcase from "@/features/auth/components/auth-showcase";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <ThemeProvider forcedTheme="light">
      <div className="grid min-h-svh bg-card text-black max-lg:grid-rows-[auto_1fr] lg:grid-cols-2">
        <AuthShowcase />
        <main className="page-gutter relative flex items-center bg-card pt-8 pb-16 max-lg:-mt-9 max-lg:items-start max-lg:rounded-t-[2.25rem] lg:py-10">
          <div className="mx-auto w-full max-w-md">{children}</div>
        </main>
      </div>
    </ThemeProvider>
  );
}
