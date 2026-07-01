"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { QrCode, Moon, Sun, LayoutDashboard, ClipboardList } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/kuesioner", label: "Isi Kuesioner", icon: ClipboardList },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/70 backdrop-blur-xl dark:border-white/5 dark:bg-[#070B14]/70">
      <div className="container-app flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-display font-bold text-lg">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-qris-gradient text-white shadow-glow">
            <QrCode size={18} />
          </span>
          <span className="hidden sm:inline">
            QRIS <span className="gradient-text">Ngargoyoso</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1.5">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-qris-blue/10 text-qris-blue-700 dark:bg-qris-blue-500/15 dark:text-qris-blue-300"
                    : "text-slate-600 hover:bg-black/5 dark:text-slate-300 dark:hover:bg-white/5"
                )}
              >
                <Icon size={16} />
                <span className="hidden sm:inline">{link.label}</span>
              </Link>
            );
          })}
          <button
            onClick={toggleTheme}
            aria-label="Ganti tema"
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-black/5 bg-white text-slate-600 transition-transform hover:scale-105 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </nav>
      </div>
    </header>
  );
}
