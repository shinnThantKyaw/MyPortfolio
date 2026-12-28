"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Lightbulb,
  Sparkles,
  User,
  Users,
  X,
} from "lucide-react";
import type { Project } from "@/data/portfolio";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [slideIndex, setSlideIndex] = useState(0);

  // Reset gallery index when switching projects
  useEffect(() => {
    setSlideIndex(0);
  }, [project?.id]);

  // Escape key & arrow navigation + body scroll lock
  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        setSlideIndex((i) => (i + 1) % project.screenshots.length);
      }
      if (e.key === "ArrowLeft") {
        setSlideIndex(
          (i) => (i - 1 + project.screenshots.length) % project.screenshots.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  const currentShot = project?.screenshots[slideIndex];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
          >
            {/* Sticky modal header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] bg-[var(--surface)] px-5 py-4 sm:px-7">
              <div>
                <div className="mb-1.5 flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium"
                    style={{
                      backgroundColor:
                        project.type === "team"
                          ? "var(--badge-team-bg)"
                          : "var(--badge-solo-bg)",
                      color:
                        project.type === "team"
                          ? "var(--badge-team-text)"
                          : "var(--badge-solo-text)",
                      borderColor:
                        project.type === "team"
                          ? "var(--badge-team-border)"
                          : "var(--badge-solo-border)",
                    }}
                  >
                    {project.type === "team" ? (
                      <Users className="h-3 w-3" />
                    ) : (
                      <User className="h-3 w-3" />
                    )}
                    {project.type === "team"
                      ? `Team Project · ${project.teamSize} contributors`
                      : "Solo Project"}
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {project.year}
                  </span>
                  <span className="rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                    {project.status}
                  </span>
                </div>

                <h2
                  id="modal-project-title"
                  className="text-xl font-extrabold tracking-tight text-[var(--text)] sm:text-2xl"
                >
                  {project.title}
                </h2>
                <p className="text-sm text-[var(--text-muted)]">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
              {/* Screenshot Gallery */}
              {currentShot && (
                <div className="mb-6">
                  <div className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)]">
                    <div
                      className={`relative flex w-full items-center justify-center overflow-hidden ${
                        project.orientation === "portrait"
                          ? "h-[360px] py-4 sm:h-[420px]"
                          : "aspect-[16/8.2]"
                      }`}
                    >
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={currentShot.src}
                          initial={{ opacity: 0, x: 14 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -14 }}
                          transition={{ duration: 0.2 }}
                          className={
                            project.orientation === "portrait"
                              ? "relative h-full aspect-[9/19] overflow-hidden rounded-2xl border-2 border-slate-800/80 bg-slate-950 shadow-xl"
                              : "relative h-full w-full"
                          }
                        >
                          <Image
                            src={currentShot.src}
                            alt={currentShot.alt}
                            fill
                            sizes={
                              project.orientation === "portrait"
                                ? "260px"
                                : "(max-width: 768px) 100vw, 720px"
                            }
                            className={
                              project.orientation === "portrait"
                                ? "object-cover object-top"
                                : "object-contain bg-[var(--bg-subtle)]"
                            }
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {project.screenshots.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setSlideIndex(
                              (i) =>
                                (i - 1 + project.screenshots.length) %
                                project.screenshots.length
                            )
                          }
                          aria-label="Previous screenshot"
                          className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/90 text-[var(--text)] shadow-sm backdrop-blur-sm transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setSlideIndex(
                              (i) => (i + 1) % project.screenshots.length
                            )
                          }
                          aria-label="Next screenshot"
                          className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)]/90 text-[var(--text)] shadow-sm backdrop-blur-sm transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </>
                    )}
                  </div>

                  {/* Caption + counter */}
                  <div className="mt-2.5 flex items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
                    <p>{currentShot.caption}</p>
                    <span className="shrink-0 font-mono">
                      {slideIndex + 1} / {project.screenshots.length}
                    </span>
                  </div>

                  {/* Thumbnail strip */}
                  {project.screenshots.length > 1 && (
                    <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                      {project.screenshots.map((shot, idx) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setSlideIndex(idx)}
                          aria-label={`View screenshot ${idx + 1}: ${shot.alt}`}
                          className={`relative shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                            project.orientation === "portrait"
                              ? "h-14 w-8"
                              : "h-12 w-20"
                          } ${
                            idx === slideIndex
                              ? "border-[var(--accent)] opacity-100 ring-2 ring-[var(--accent-soft)]"
                              : "border-transparent opacity-55 hover:opacity-90"
                          }`}
                        >
                          <Image
                            src={shot.src}
                            alt={shot.alt}
                            fill
                            sizes="96px"
                            className="object-cover object-top"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Quick metrics & links bar */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
                {project.metrics && (
                  <div className="flex flex-wrap gap-5">
                    {project.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                          {m.label}
                        </p>
                        <p className="text-sm font-bold text-[var(--text)]">
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    View Code
                  </a>
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                      title={project.links.live}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)] dark:text-slate-950"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {project.links.liveSecondary ? "Live Demo 1" : "Live Demo"}
                    </a>
                  )}
                  {project.links.liveSecondary && (
                    <a
                      href={project.links.liveSecondary}
                      target="_blank"
                      rel="noreferrer"
                      title={project.links.liveSecondary}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-white dark:hover:text-slate-950"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo 2
                    </a>
                  )}
                </div>
              </div>

              {/* Overview */}
              <div className="space-y-6 text-sm leading-relaxed text-[var(--text-secondary)]">
                <div>
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--text)]">
                    Overview
                  </h3>
                  <p>{project.overview}</p>
                </div>

                {/* Role & My Specific Contributions */}
                <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-4 sm:p-5">
                  <div className="mb-2.5 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                      {project.type === "team"
                        ? "My Role & Specific Contributions"
                        : "What I Built"}
                    </h3>
                  </div>
                  <p className="mb-3 text-xs font-semibold text-[var(--text)]">
                    Role: {project.roleTitle}
                  </p>
                  <ul className="space-y-2">
                    {project.contributions.map((item, idx) => (
                      <li key={idx} className="flex gap-2.5 text-sm">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Features */}
                <div>
                  <h3 className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text)]">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    Key Features
                  </h3>
                  <ul className="grid gap-2 sm:grid-cols-2">
                    {project.features.map((item, idx) => (
                      <li
                        key={idx}
                        className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[13px]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technical Challenges */}
                <div>
                  <h3 className="mb-2.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text)]">
                    <Lightbulb className="h-4 w-4 text-amber-500" />
                    Technical Challenges & What I Learned
                  </h3>
                  <ul className="space-y-2.5">
                    {project.challenges.map((item, idx) => (
                      <li
                        key={idx}
                        className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-[13px]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Grouped Tech Stack */}
                <div>
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--text)]">
                    Tech Stack
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {(
                      [
                        ["Frontend", project.techStack.frontend],
                        ["Styling & UI", project.techStack.styling],
                        ["Backend / Data", project.techStack.backend],
                        ["Tooling & Deploy", project.techStack.tooling],
                      ] as const
                    ).map(
                      ([label, items]) =>
                        items &&
                        items.length > 0 && (
                          <div
                            key={label}
                            className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3"
                          >
                            <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                              {label}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {items.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
