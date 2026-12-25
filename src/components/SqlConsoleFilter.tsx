"use client";

import React, { useState, useEffect, useRef } from "react";
import { Terminal } from "lucide-react";
import { Project } from "@/data/portfolioData";
import { useLanguage } from "@/context/LanguageContext";

export type QueryPresetId = "all" | "de" | "robotics" | "ml";

interface QueryPreset {
  id: QueryPresetId;
  query: string;
  descriptionKey: "allProjects" | "dataEngineering" | "roboticsSwarmSystems" | "pythonMlDriven";
  filterFn: (projects: Project[]) => Project[];
}

export const QUERY_PRESETS: QueryPreset[] = [
  {
    id: "all",
    query: "SELECT * FROM projects ORDER BY date_created DESC;",
    descriptionKey: "allProjects",
    filterFn: (projects) => projects,
  },
  {
    id: "de",
    query: "SELECT * FROM projects WHERE category = 'Data Engineering';",
    descriptionKey: "dataEngineering",
    filterFn: (projects) => projects.filter((p) => p.category === "Data Engineering"),
  },
  {
    id: "robotics",
    query: "SELECT * FROM projects WHERE category = 'Robotics & AI';",
    descriptionKey: "roboticsSwarmSystems",
    filterFn: (projects) => projects.filter((p) => p.category === "Robotics & AI"),
  },
  {
    id: "ml",
    query: "SELECT * FROM projects WHERE tags LIKE '%Python%';",
    descriptionKey: "pythonMlDriven",
    filterFn: (projects) => projects.filter((p) => p.techStack.includes("Python")),
  },
];

interface SqlConsoleFilterProps {
  activeQueryId: QueryPresetId;
  rowCount: number;
  onSelectQuery: (id: QueryPresetId) => void;
}

const KEYWORDS = new Set(["SELECT", "FROM", "WHERE", "ORDER", "BY", "DESC", "LIKE"]);
const STRINGS = new Set(["'projects'", "'Data Engineering'", "'Robotics & AI'", "'%Python%'"]);
const OPERATORS = new Set(["*", "=", "%"]);

export default function SqlConsoleFilter({
  activeQueryId,
  rowCount,
  onSelectQuery,
}: SqlConsoleFilterProps) {
  const { t } = useLanguage();
  const [displayedQueryText, setDisplayedQueryText] = useState(QUERY_PRESETS[0].query);
  const [isTyping, setIsTyping] = useState(false);
  const typingTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    };
  }, []);

  const handlePresetClick = (preset: QueryPreset) => {
    if (typingTimerRef.current) {
      clearInterval(typingTimerRef.current);
      typingTimerRef.current = null;
    }

    onSelectQuery(preset.id);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplayedQueryText(preset.query);
      setIsTyping(false);
      return;
    }

    setIsTyping(true);
    setDisplayedQueryText("");
    let index = 0;

    typingTimerRef.current = setInterval(() => {
      index += 2;
      setDisplayedQueryText(preset.query.slice(0, index));
      if (index >= preset.query.length) {
        if (typingTimerRef.current) {
          clearInterval(typingTimerRef.current);
          typingTimerRef.current = null;
        }
        setDisplayedQueryText(preset.query);
        setIsTyping(false);
      }
    }, 16);
  };

  const renderHighlightedSql = (sql: string) => {
    const parts = sql.split(/('[^']*'|\s+|,|;)/);
    return parts.map((part, idx) => {
      const trimmed = part.trim().replace(/;$/, "");
      if (KEYWORDS.has(trimmed.toUpperCase())) {
        return <span key={idx} className="text-brand-purple font-bold">{part}</span>;
      }
      if (STRINGS.has(trimmed)) {
        return <span key={idx} className="text-brand-emerald">{part}</span>;
      }
      if (OPERATORS.has(trimmed)) {
        return <span key={idx} className="text-brand-cyan font-semibold">{part}</span>;
      }
      if (trimmed === "projects") {
        return (
          <span key={idx} className="text-slate-200 underline decoration-brand-cyan/40">
            {part}
          </span>
        );
      }
      return <span key={idx} className="text-slate-300">{part}</span>;
    });
  };

  return (
    <div className="w-full flex flex-col gap-4">
      {/* Selector preset buttons */}
      <div className="flex flex-wrap gap-2" role="group" aria-label={t("sqlConsoleLabel")}>
        {QUERY_PRESETS.map((preset) => {
          const isActive = activeQueryId === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => handlePresetClick(preset)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan ${
                isActive
                  ? "bg-brand-cyan/10 border-brand-cyan text-brand-cyan font-bold"
                  : "bg-white/60 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700"
              }`}
            >
              {t(preset.descriptionKey)}
            </button>
          );
        })}
      </div>

      {/* SQL Terminal Console */}
      <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg">
        <div className="bg-slate-100 dark:bg-[#0b0e14] px-4 py-2.5 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-brand-cyan" />
            <span className="text-xs font-mono font-bold text-slate-600 dark:text-slate-400">
              query_console.sql
            </span>
          </div>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
          </div>
        </div>

        <div className="bg-slate-950 p-5 font-mono text-sm min-h-[100px] flex flex-col justify-between">
          <div className="flex items-start gap-3">
            <span className="text-brand-cyan font-bold select-none">&gt;</span>
            <div className="flex-1 whitespace-pre-wrap leading-relaxed text-left">
              {renderHighlightedSql(displayedQueryText)}
              {isTyping && (
                <span className="inline-block w-1.5 h-4 bg-brand-cyan animate-pulse ml-0.5 align-middle" />
              )}
            </div>
          </div>

          <div
            aria-live="polite"
            className="mt-6 flex items-center justify-between text-xs text-slate-400 font-mono border-t border-slate-800 pt-3 select-none"
          >
            <span>STATUS: {isTyping ? "RUNNING..." : "SUCCESS"}</span>
            <span>{rowCount} rows returned</span>
          </div>
        </div>
      </div>
    </div>
  );
}
