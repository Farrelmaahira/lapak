"use client";

import { useTheme } from "next-themes";
import Icons from "@/components/icons";
import Button from "@/components/ui/button/button";
import startThemeTransition from "@/lib/start-theme-transition";

export default function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const next = resolvedTheme === "dark" ? "light" : "dark";
  return (
    <Button
      variant="secondary"
      size="icon"
      className="size-11"
      aria-label="Ganti mode terang atau gelap"
      onClick={(event) => startThemeTransition(() => setTheme(next), event)}
    >
      <Icons.brightness />
    </Button>
  );
}
