"use client";

import React, { useEffect } from "react";
import { X, Download, Printer, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  resumeUrl: string;
}

export default function ResumeModal({ isOpen, onClose, resumeUrl }: ResumeModalProps) {
  const { t } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handlePrint = () => {
    const printWindow = window.open(resumeUrl, "_blank", "noopener,noreferrer");
    if (printWindow) {
      printWindow.addEventListener("load", () => {
        printWindow.print();
      });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t("viewResume")}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 select-none"
        >
          {/* Overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/65 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", duration: 0.4, bounce: 0.1 }}
            className="relative w-full max-w-4xl h-[85vh] bg-white dark:bg-[#0b0e14] border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col z-10"
          >
            {/* Header Control Bar */}
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-[#0e121a]/80">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-brand-cyan animate-pulse" />
                <span className="text-xs font-mono font-bold tracking-tight text-slate-600 dark:text-slate-400">
                  Pratik_Waghmode_Resume.pdf
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  aria-label="Print Resume"
                  className="p-2 rounded-xl text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  title="Print Resume"
                >
                  <Printer className="w-4 h-4" />
                </button>

                <a
                  href={resumeUrl}
                  download
                  aria-label="Download PDF"
                  className="p-2 rounded-xl text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  title="Download PDF"
                >
                  <Download className="w-4 h-4" />
                </a>

                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open in New Tab"
                  className="p-2 rounded-xl text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  title="Open in New Tab"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>

                <div className="h-4 w-px bg-slate-300 dark:bg-slate-800 mx-1" />

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Viewer"
                  className="p-2 rounded-xl bg-slate-200/60 hover:bg-red-500/15 text-slate-700 hover:text-red-600 dark:bg-slate-800/50 dark:hover:bg-red-500/20 dark:text-slate-300 dark:hover:text-red-400 transition-colors cursor-pointer"
                  title="Close Viewer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Embedded Resume Viewport */}
            <div className="flex-1 bg-slate-100 dark:bg-[#07090d] p-3 md:p-4 overflow-hidden relative flex flex-col gap-2">
              <iframe
                src={`${resumeUrl}#toolbar=0&navpanes=0`}
                className="w-full flex-1 border-0 rounded-2xl bg-white shadow-sm"
                title="Pratik Waghmode Resume PDF"
              />
              <p className="sm:hidden text-center text-[11px] font-mono text-slate-500 dark:text-slate-400">
                {t("openPdfFallback")}{" "}
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-cyan underline"
                >
                  {t("openPdfNewTab")}
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
