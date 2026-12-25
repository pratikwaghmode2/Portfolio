"use client";

import React, { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";
import LanguageToggle from "./LanguageToggle";

const NAV_ITEMS = [
  { id: "experience", labelKey: "navExperience" },
  { id: "projects", labelKey: "navProjects" },
  { id: "certifications", labelKey: "navCertifications" },
  { id: "achievements", labelKey: "navAchievements" },
  { id: "blog", labelKey: "navBlog" },
  { id: "contact", labelKey: "navContact" },
] as const;

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { language, t } = useLanguage();
  const [activeId, setActiveId] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? "bg-white/85 dark:bg-[#07090e]/85 backdrop-blur-lg border-b border-slate-200/80 dark:border-slate-800/80 shadow-sm"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="w-full max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4"
      >
        <a
          href="#top"
          className="flex items-center gap-2 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-lg"
          aria-label={t("navHome")}
        >
          <span className="font-mono text-sm font-bold tracking-widest uppercase bg-slate-900 text-white dark:bg-white dark:text-slate-950 px-2.5 py-1 rounded-lg">
            PW
          </span>
          <span className="font-bold text-sm font-mono text-slate-800 dark:text-slate-200 hidden sm:inline">
            Pratik W.
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan ${
                  isActive
                    ? "text-brand-cyan bg-brand-cyan/10"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/50 dark:hover:bg-slate-800/60"
                }`}
              >
                {t(item.labelKey)}
              </a>
            );
          })}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-xl glass hover:bg-slate-200/60 dark:hover:bg-slate-800/60 transition-colors border border-slate-200 dark:border-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
            aria-label={
              theme === "dark"
                ? language === "de"
                  ? "Zum hellen Design wechseln"
                  : "Switch to light mode"
                : language === "de"
                ? "Zum dunklen Design wechseln"
                : "Switch to dark mode"
            }
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-yellow-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-xl glass hover:bg-slate-200/60 dark:hover:bg-slate-800/60 transition-colors border border-slate-200 dark:border-slate-800 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-[#07090e]/95 backdrop-blur-lg"
        >
          <div className="max-w-6xl mx-auto px-6 py-3 grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 rounded-xl text-xs font-mono font-semibold transition-colors ${
                    isActive
                      ? "text-brand-cyan bg-brand-cyan/10"
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70"
                  }`}
                >
                  {t(item.labelKey)}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
