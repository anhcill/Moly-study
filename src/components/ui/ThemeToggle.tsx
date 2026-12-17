"use client";

import { Moon, Sun } from "lucide-react";

const THEME_STORAGE_KEY = "molystudy-theme";

export function ThemeToggle() {
  const handleToggle = () => {
    const root = document.documentElement;
    const willBeDark = !root.classList.contains("dark");
    root.classList.toggle("dark", willBeDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, willBeDark ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Chuyển đổi giao diện Sáng và Tối"
      title="Chuyển chế độ Sáng / Tối"
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#dce4f0] bg-[#f3f5f9] px-2.5 py-1 text-[11.5px] font-bold text-[#011337] transition-all duration-200 hover:border-[#011337]/40 hover:bg-[#eaf2ff] active:scale-95 dark:border-slate-700 dark:bg-slate-800/90 dark:text-amber-300 dark:hover:border-amber-400/50 dark:hover:bg-slate-800"
    >
      <span className="inline-flex items-center gap-1 dark:hidden">
        <Moon className="h-3.5 w-3.5 text-[#011337]" />
        <span className="hidden sm:inline">Tối</span>
      </span>
      <span className="hidden items-center gap-1 dark:inline-flex">
        <Sun className="h-3.5 w-3.5 text-amber-300" />
        <span className="hidden sm:inline">Sáng</span>
      </span>
    </button>
  );
}
