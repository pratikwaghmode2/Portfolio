"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Globe } from "lucide-react";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={() => setLanguage(language === "en" ? "de" : "en")}
      className="flex items-center gap-1.5 px-3 py-2 rounded-xl glass hover:bg-slate-200/60 dark:hover:bg-slate-800/60 transition-colors border border-slate-200 dark:border-slate-800 cursor-pointer font-mono text-xs font-bold text-slate-800 dark:text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
      aria-label={language === "en" ? "Switch language to German" : "Sprache auf Englisch wechseln"}
      title={language === "en" ? "Deutsch" : "English"}
    >
      <Globe className="w-3.5 h-3.5 text-brand-cyan" />
      <span>{language === "en" ? "EN" : "DE"}</span>
    </button>
  );
}
