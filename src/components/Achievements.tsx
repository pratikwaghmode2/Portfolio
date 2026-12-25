"use client";

import React from "react";
import { Trophy } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";

export default function Achievements() {
  const { data, t } = useLanguage();
  const { achievements } = data;

  return (
    <section
      id="achievements"
      className="scroll-mt-20 py-16 md:py-20 px-2 md:px-6 w-full max-w-6xl mx-auto border-b border-slate-200 dark:border-slate-800"
    >
      {/* Section Header */}
      <div className="flex flex-col items-center justify-center text-center mb-10">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {t("achievementsTitle")}
        </h2>
        <div className="h-1 w-20 bg-brand-cyan rounded mt-3 mb-4" />
        <p className="text-slate-600 dark:text-slate-400 max-w-lg">
          {t("achievementsSubtitle")}
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievements.map((ach, index) => (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.04 }}
            key={ach.id}
            className="glass-premium p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-5 items-start sm:items-center hover:border-slate-300 dark:hover:border-slate-700 transition-colors group text-left"
          >
            {/* Highlight Circle Badge */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-slate-900 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 flex shrink-0 flex-col items-center justify-center text-center text-white p-2 select-none group-hover:border-brand-cyan transition-colors duration-200">
              <span className="text-[10px] uppercase font-mono tracking-tighter text-slate-400">
                {t("impactLabel")}
              </span>
              <span className="text-xs sm:text-sm font-extrabold font-mono text-brand-cyan mt-0.5 leading-none">
                {ach.highlight.split(" ")[0]}
              </span>
              {ach.highlight.includes(" ") && (
                <span className="text-[9px] font-mono text-slate-300 tracking-tighter truncate w-full">
                  {ach.highlight.split(" ").slice(1).join(" ")}
                </span>
              )}
            </div>

            {/* Text Info */}
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {ach.category}
                </span>
                <Trophy className="w-3.5 h-3.5 text-yellow-500" aria-hidden="true" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                {ach.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {ach.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
