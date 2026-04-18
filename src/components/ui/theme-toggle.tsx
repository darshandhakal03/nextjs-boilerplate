"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

const themes = ["light", "dark", "system"] as const;
type ThemeOption = (typeof themes)[number];

function nextTheme(currentTheme: string | undefined): ThemeOption {
  const normalized = themes.includes((currentTheme ?? "system") as ThemeOption)
    ? (currentTheme as ThemeOption)
    : "system";
  const currentIndex = themes.indexOf(normalized);
  const nextIndex = (currentIndex + 1) % themes.length;
  return themes[nextIndex] ?? "system";
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const activeTheme = theme ?? "system";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={() => setTheme(nextTheme(activeTheme))}
      aria-label="Switch theme"
      title="Switch theme"
      className="shrink-0"
    >
      <span className="sr-only">Switch theme</span>
      <Sun className="size-4 dark:hidden" />
      <Moon className="hidden size-4 dark:block" />
    </Button>
  );
}
