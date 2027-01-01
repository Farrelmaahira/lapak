"use client";

import { type ToasterProps as SonnerProps, Toaster as Sonner } from "sonner";
import { useTheme } from "next-themes";

interface ToasterProps extends SonnerProps {}

export default function Toaster({ ...props }: ToasterProps) {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as SonnerProps["theme"]}
      className="toaster group **:data-sonner-toast:-translate-y-1/2"
      style={
        {
          "--width": "28rem",
          // Sonner tidak punya posisi tengah layar.
          top: "50%",
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
        } as React.CSSProperties
      }
      position="top-center"
      {...props}
    />
  );
}
