"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const scriptProps = typeof window === "undefined" 
    ? undefined 
    : ({ type: "application/json" } as const);
  return (
    <NextThemesProvider 
      attribute="class" 
      defaultTheme="system" 
      enableSystem
      disableTransitionOnChange 
    >
      {children}
    </NextThemesProvider>
  );
}