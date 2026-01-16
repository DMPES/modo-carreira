"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Home" },
  { href: "/setup", label: "Setup" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/news", label: "Notícias" },
  { href: "/settings", label: "Configurações" }
];

export function Navbar() {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const stored = localStorage.getItem("mood-carreira-theme");
    const initial = stored === "dark" ? "dark" : "light";
    setTheme(initial);
    document.body.classList.toggle("dark", initial === "dark");
  }, []);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("mood-carreira-theme", next);
    document.body.classList.toggle("dark", next === "dark");
  };

  return (
    <nav className="sticky top-0 z-40 border-b border-ink-200/60 bg-white/80 backdrop-blur dark:border-ink-800 dark:bg-ink-950/80">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="text-lg font-bold tracking-tight text-ink-900 dark:text-white">
          mood carreira
        </Link>
        <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-ink-600 dark:text-ink-200">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-3 py-1 transition ${
                pathname === link.href
                  ? "bg-ink-900 text-white dark:bg-white dark:text-ink-900"
                  : "hover:text-ink-900 dark:hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <Button variant="ghost" size="sm" onClick={toggleTheme}>
          {theme === "light" ? "Modo escuro" : "Modo claro"}
        </Button>
      </div>
    </nav>
  );
}
