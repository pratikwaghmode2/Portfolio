"use client";

import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { data, t } = useLanguage();
  const { name, github, linkedin, email } = data.profile;

  return (
    <footer className="w-full py-8 mt-8 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 font-mono">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span>© {new Date().getFullYear()} {name}. All rights reserved.</span>

        <div className="flex items-center gap-4">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-cyan transition-colors"
          >
            GitHub
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-cyan transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-1 hover:text-brand-cyan transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            Email
          </a>
          <a
            href="#top"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-brand-cyan hover:text-brand-cyan transition-colors"
          >
            <ArrowUp className="w-3 h-3" />
            {t("backToTop")}
          </a>
        </div>
      </div>
    </footer>
  );
}
