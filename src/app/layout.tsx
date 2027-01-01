import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import TooltipProvider from "@/components/ui/tooltip/tooltip-provider";
import "@/styles/tokens.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.BETTER_AUTH_URL ?? "http://localhost:3000"),
  title: { default: "Lapak", template: "%s | Lapak" },
  description: "Dashboard penjualan dan pajak untuk UMKM",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${jetBrainsMono.variable} font-sans antialiased`}
      suppressHydrationWarning
    >
      <body>
        <TooltipProvider>{children}</TooltipProvider>
      </body>
    </html>
  );
}
