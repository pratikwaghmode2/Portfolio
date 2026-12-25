"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { BookOpen, Calendar, Clock, ChevronDown, ChevronUp, X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";

function renderLinkedContent(text: string) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);
  return parts.map((part, idx) => {
    if (/^https?:\/\//.test(part)) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-cyan underline decoration-brand-cyan/50 hover:decoration-brand-cyan break-all"
        >
          {part}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

interface LightboxState {
  images: string[];
  index: number;
  title: string;
}

export default function Blog() {
  const { data, t } = useLanguage();
  const { blogPosts } = data;
  const [expandedPostId, setExpandedPostId] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedPostId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
        );
      }
      if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }
            : null
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightbox]);

  if (!blogPosts || blogPosts.length === 0) return null;

  return (
    <section
      id="blog"
      className="scroll-mt-20 py-16 md:py-20 px-2 md:px-6 w-full max-w-6xl mx-auto border-b border-slate-200 dark:border-slate-800"
    >
      {/* Section Header */}
      <div className="flex flex-col items-center justify-center text-center mb-10">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {t("careerUpdates")}
        </h2>
        <div className="h-1 w-20 bg-brand-cyan rounded mt-3 mb-4" />
        <p className="text-slate-600 dark:text-slate-400 max-w-lg">
          {t("blogSubtitle")}
        </p>
      </div>

      {/* Blog Cards List */}
      <div className="space-y-6">
        {blogPosts.map((post) => {
          const isExpanded = expandedPostId === post.id;
          const allImages = [
            post.imageUrl,
            ...(post.secondaryImageUrl ? [post.secondaryImageUrl] : []),
            ...(post.galleryImages ?? []),
          ];

          return (
            <motion.article
              layout
              key={post.id}
              className="glass-premium p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row gap-6 md:items-start transition-colors duration-200 hover:border-slate-300 dark:hover:border-slate-700"
            >
              {/* Featured Image (clickable for lightbox) */}
              <button
                type="button"
                onClick={() => setLightbox({ images: allImages, index: 0, title: post.title })}
                aria-label={`View image for ${post.title}`}
                className="relative w-full md:w-64 h-48 rounded-2xl overflow-hidden border border-slate-200/60 dark:border-slate-800/80 shrink-0 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
              >
                <Image
                  src={post.imageUrl}
                  alt={post.title}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 256px"
                />
                <span className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-slate-900/65 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>
              </button>

              {/* Text Area */}
              <div className="flex-1 flex flex-col justify-between h-full space-y-4">
                <div className="space-y-2.5 text-left">
                  <div className="flex flex-wrap items-center gap-3.5 text-xs font-mono font-bold">
                    <span className="text-brand-cyan uppercase tracking-wider">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                {/* Collapsible Content */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden text-left"
                    >
                      <div className="pt-4 border-t border-slate-200/70 dark:border-slate-800/80 text-sm text-slate-700 dark:text-slate-300 space-y-4 whitespace-pre-wrap leading-relaxed">
                        <div>{renderLinkedContent(post.content)}</div>

                        {post.secondaryImageUrl && (
                          <button
                            type="button"
                            onClick={() =>
                              setLightbox({
                                images: allImages,
                                index: 1,
                                title: post.title,
                              })
                            }
                            aria-label={`View photo for ${post.title}`}
                            className="relative block w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-slate-200/60 dark:border-slate-800/80 mt-4 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                          >
                            <Image
                              src={post.secondaryImageUrl}
                              alt={`${post.title} photo`}
                              fill
                              className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                              sizes="(max-width: 768px) 100vw, 600px"
                            />
                            <span className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-slate-900/65 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                              <ZoomIn className="w-3.5 h-3.5" />
                            </span>
                          </button>
                        )}

                        {post.galleryImages && post.galleryImages.length > 0 && (
                          <div className="grid grid-cols-2 gap-3 mt-4">
                            {post.galleryImages.map((img, i) => {
                              const lightboxIdx = (post.secondaryImageUrl ? 2 : 1) + i;
                              return (
                                <button
                                  type="button"
                                  key={img}
                                  onClick={() =>
                                    setLightbox({
                                      images: allImages,
                                      index: lightboxIdx,
                                      title: post.title,
                                    })
                                  }
                                  aria-label={`View photo ${i + 2} for ${post.title}`}
                                  className="relative w-full h-48 sm:h-56 rounded-xl overflow-hidden border border-slate-200/60 dark:border-slate-800/80 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan"
                                >
                                  <Image
                                    src={img}
                                    alt={`${post.title} photo ${i + 2}`}
                                    fill
                                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                    sizes="(max-width: 768px) 50vw, 300px"
                                  />
                                  <span className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-slate-900/65 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                    <ZoomIn className="w-3.5 h-3.5" />
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Expansion button */}
                <div className="pt-2 flex justify-start">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleExpand(post.id)}
                    className="flex items-center gap-1.5 text-xs font-mono font-bold tracking-tight text-slate-700 hover:text-brand-cyan dark:text-slate-300 dark:hover:text-brand-cyan transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-cyan rounded"
                  >
                    {isExpanded ? (
                      <>
                        <ChevronUp className="w-4 h-4" />
                        {t("collapseStory")}
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4" />
                        {t("readFullStory")}
                        <BookOpen className="w-3.5 h-3.5 ml-0.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Photo Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.title}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close photo viewer"
              className="absolute top-4 right-4 p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-20"
            >
              <X className="w-5 h-5" />
            </button>

            {lightbox.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightbox((prev) =>
                      prev
                        ? { ...prev, index: (prev.index - 1 + prev.images.length) % prev.images.length }
                        : null
                    );
                  }}
                  aria-label="Previous photo"
                  className="absolute left-4 p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-20"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightbox((prev) =>
                      prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null
                    );
                  }}
                  aria-label="Next photo"
                  className="absolute right-4 p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-20"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            <motion.div
              key={lightbox.index}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-4xl h-[80vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox.images[lightbox.index]}
                alt={`${lightbox.title} (${lightbox.index + 1} / ${lightbox.images.length})`}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </motion.div>

            {lightbox.images.length > 1 && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white/10 text-white text-xs font-mono">
                {lightbox.index + 1} / {lightbox.images.length}
              </div>
            )}
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
