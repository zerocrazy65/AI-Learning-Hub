"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { BookOpen, CheckCircle2, Layers, Menu, Moon, Sun, X } from "lucide-react";
import { useProgress } from "@/lib/progress-store";

const NAV_LINKS = [
  { href: "/", label: "แผนการเรียน", icon: BookOpen },
  { href: "/stack", label: "Stack & มาตรฐาน", icon: Layers },
  { href: "/progress", label: "ความคืบหน้า", icon: CheckCircle2 },
];

export function TopNav() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { hydrated, completedLessons } = useProgress();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const totalLessons = 45;
  const pct = hydrated ? Math.round((completedLessons.length / totalLessons) * 100) : 0;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2.5 text-ink transition-opacity hover:opacity-85"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-teal/30 bg-teal-soft font-mono text-xs font-bold text-teal">
            AI
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight sm:text-base">
              AI Learning Hub
            </span>
            <span className="hidden text-xs text-muted sm:block">
              Web Developer AI Engineering · 132 ชม.
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="เมนูหลัก">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/" || pathname.startsWith("/modules/")
                : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-teal-soft text-teal"
                    : "text-muted hover:bg-subtle hover:text-ink"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
                {item.href === "/progress" && hydrated && (
                  <span className="rounded-full bg-surface px-2 py-0.5 font-mono text-xs text-ink border border-line">
                    {pct}%
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label="สลับโหมดสีสว่างและมืด"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:bg-subtle"
          >
            {mounted ? (
              resolvedTheme === "dark" ? (
                <Sun className="h-4 w-4 text-amber" />
              ) : (
                <Moon className="h-4 w-4 text-muted" />
              )
            ) : (
              <span className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="เปิดหรือปิดเมนูนำทาง"
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-surface text-ink md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileOpen && (
        <nav
          aria-label="เมนูมือถือ"
          className="border-t border-line bg-surface px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/" || pathname.startsWith("/modules/")
                  : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex min-h-11 items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                    active ? "bg-teal-soft text-teal" : "text-ink hover:bg-subtle"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  {item.href === "/progress" && hydrated && (
                    <span className="rounded-full border border-line bg-canvas px-2.5 py-0.5 font-mono text-xs">
                      {completedLessons.length}/{totalLessons} บท ({pct}%)
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
