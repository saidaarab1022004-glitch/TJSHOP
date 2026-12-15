"use client";

import { Moon, Sun } from "lucide-react";
import { useI18n } from "@/lib/i18n/client";

export function ThemeToggle() {
  const { t } = useI18n();
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("tj-theme", dark ? "dark" : "light");
  }
  return (
    <button onClick={toggle} aria-label={t.nav.theme} className="grid size-11 place-items-center rounded-full transition hover:bg-subtle">
      <Sun className="hidden size-5 dark:block" aria-hidden />
      <Moon className="size-5 dark:hidden" aria-hidden />
    </button>
  );
}
