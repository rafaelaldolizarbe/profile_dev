"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useTheme } from "next-themes";

const localeLabels: Record<string, string> = {
  pt: "PT",
  en: "EN",
  es: "ES",
};

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-8 h-8" />;

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-600 hover:border-cyan-400 transition-colors text-sm"
      aria-label="Toggle theme"
    >
      {isDark ? "☀️" : "🌙"}
    </button>
  );
}

export default function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  function switchLocale(next: string) {
    const segments = pathname.split("/");
    segments[1] = next;
    router.push(segments.join("/") || "/");
    setLangOpen(false);
    setMenuOpen(false);
  }

  const base = `/${locale}`;

  return (
    <header className="sticky top-0 z-50 bg-slate-900 text-white shadow-lg">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href={base} className="text-xl font-bold tracking-tight hover:text-cyan-400 transition-colors">
          Rafael Lizarbe
        </Link>

        <div className="hidden md:flex items-center gap-5 text-sm font-medium">
          <Link href={`${base}/#sobre`} className="hover:text-cyan-400 transition-colors">{t("about")}</Link>
          <Link href={`${base}/#habilidades`} className="hover:text-cyan-400 transition-colors">{t("skills")}</Link>
          <Link href={`${base}/#projetos`} className="hover:text-cyan-400 transition-colors">{t("projects")}</Link>
          <Link href={`${base}/#experiencia`} className="hover:text-cyan-400 transition-colors">{t("experience")}</Link>
          <Link href={`${base}/#freelance`} className="hover:text-cyan-400 transition-colors">{t("freelance")}</Link>
          <Link href={`${base}/#contato`} className="hover:text-cyan-400 transition-colors">{t("contact")}</Link>
          <Link href={`${base}/privacy-policy`} className="hover:text-cyan-400 transition-colors">{t("privacy")}</Link>
          <Link href={`${base}/terms`} className="hover:text-cyan-400 transition-colors">{t("terms")}</Link>

          <ThemeToggle />

          {/* Language switcher */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1 border border-slate-600 hover:border-cyan-400 hover:text-cyan-400 px-2.5 py-1 rounded text-xs font-semibold transition-colors"
            >
              {localeLabels[locale]} <span className="text-xs">▾</span>
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-2 bg-slate-800 border border-slate-700 rounded shadow-lg overflow-hidden">
                {Object.entries(localeLabels).map(([loc, label]) => (
                  <button
                    key={loc}
                    onClick={() => switchLocale(loc)}
                    className={`block w-full text-left px-4 py-2 text-sm hover:bg-slate-700 transition-colors ${
                      loc === locale ? "text-cyan-400 font-bold" : "text-white"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className={`block w-6 h-0.5 bg-white transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="md:hidden bg-slate-800 px-4 pb-4 flex flex-col gap-3 text-sm font-medium">
          <Link href={`${base}/#sobre`} onClick={() => setMenuOpen(false)} className="hover:text-cyan-400 transition-colors py-1">{t("about")}</Link>
          <Link href={`${base}/#habilidades`} onClick={() => setMenuOpen(false)} className="hover:text-cyan-400 transition-colors py-1">{t("skills")}</Link>
          <Link href={`${base}/#projetos`} onClick={() => setMenuOpen(false)} className="hover:text-cyan-400 transition-colors py-1">{t("projects")}</Link>
          <Link href={`${base}/#experiencia`} onClick={() => setMenuOpen(false)} className="hover:text-cyan-400 transition-colors py-1">{t("experience")}</Link>
          <Link href={`${base}/#freelance`} onClick={() => setMenuOpen(false)} className="hover:text-cyan-400 transition-colors py-1">{t("freelance")}</Link>
          <Link href={`${base}/#contato`} onClick={() => setMenuOpen(false)} className="hover:text-cyan-400 transition-colors py-1">{t("contact")}</Link>
          <Link href={`${base}/privacy-policy`} onClick={() => setMenuOpen(false)} className="hover:text-cyan-400 transition-colors py-1">{t("privacy")}</Link>
          <Link href={`${base}/terms`} onClick={() => setMenuOpen(false)} className="hover:text-cyan-400 transition-colors py-1">{t("terms")}</Link>
          <div className="flex items-center gap-3 pt-1">
            <ThemeToggle />
            {Object.entries(localeLabels).map(([loc, label]) => (
              <button
                key={loc}
                onClick={() => switchLocale(loc)}
                className={`px-3 py-1 rounded text-xs font-semibold border transition-colors ${
                  loc === locale
                    ? "border-cyan-400 text-cyan-400"
                    : "border-slate-600 text-white hover:border-cyan-400 hover:text-cyan-400"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
