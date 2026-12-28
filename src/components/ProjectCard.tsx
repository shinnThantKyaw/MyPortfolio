"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Users, User } from "lucide-react";
import type { Project } from "@/data/portfolio";

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
  index: number;
}

export function ProjectCard({ project, onOpen, index }: ProjectCardProps) {
  const isTeam = project.type === "team";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.05, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -3 }}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(project);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`View case study for ${project.title}`}
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-card)] transition-[border-color,box-shadow,background-color] duration-200 hover:border-[var(--accent-border)] hover:bg-[var(--surface-hover)] hover:shadow-[var(--shadow-card-hover)]"
    >
      {/* Visual Preview Area */}
      <div className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)]">
        {project.orientation === "landscape" ? (
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            {/* Subtle browser chrome bar */}
            <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-1.5 bg-[var(--surface)]/85 px-3 py-1.5 backdrop-blur-sm border-b border-[var(--border)]/70">
              <span className="h-2 w-2 rounded-full bg-rose-400/80" />
              <span className="h-2 w-2 rounded-full bg-amber-400/80" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
              <span className="ml-2 truncate font-mono text-[10px] text-[var(--text-muted)]">
                {project.links.live
                  ? project.links.live.replace(/^https?:\/\//, "")
                  : `${project.id}.app`}
              </span>
            </div>
            <Image
              src={project.coverImages[0]}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 1024px) 100vw, 680px"
              className="object-cover object-top pt-6 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
        ) : (
          /* Fanned 3-phone showcase for portrait mobile PWAs */
          <div className="relative flex aspect-[16/9] w-full items-center justify-center gap-3 overflow-hidden px-4 py-4 sm:gap-5">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--accent-soft),transparent_72%)]"
            />
            {project.coverImages.slice(0, 3).map((src, i) => {
              const isCenter = i === 1;
              return (
                <div
                  key={src}
                  className={`relative overflow-hidden rounded-[14px] border-2 border-slate-800/80 bg-slate-950 shadow-xl transition-transform duration-500 ease-out dark:border-slate-700/80 ${
                    isCenter
                      ? "z-10 h-[92%] aspect-[9/19] group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                      : i === 0
                        ? "h-[80%] aspect-[9/19] -rotate-6 translate-y-2 opacity-90 group-hover:-rotate-9 group-hover:-translate-x-1"
                        : "h-[80%] aspect-[9/19] rotate-6 translate-y-2 opacity-90 group-hover:rotate-9 group-hover:translate-x-1"
                  }`}
                >
                  <Image
                    src={src}
                    alt={`${project.title} screen ${i + 1}`}
                    fill
                    sizes="180px"
                    className="object-cover object-top"
                  />
                </div>
              );
            })}
          </div>
        )}

        {/* Top-right floating status chip */}
        <span
          className={`absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold backdrop-blur-md ${
            project.status === "Deployed"
              ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
              : "border-[var(--border)] bg-[var(--surface)]/85 text-[var(--text-muted)]"
          }`}
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              project.status === "Deployed" ? "bg-emerald-500" : "bg-amber-400"
            }`}
          />
          {project.status}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium"
              style={{
                backgroundColor: isTeam
                  ? "var(--badge-team-bg)"
                  : "var(--badge-solo-bg)",
                color: isTeam
                  ? "var(--badge-team-text)"
                  : "var(--badge-solo-text)",
                borderColor: isTeam
                  ? "var(--badge-team-border)"
                  : "var(--badge-solo-border)",
              }}
            >
              {isTeam ? (
                <Users className="h-3 w-3" />
              ) : (
                <User className="h-3 w-3" />
              )}
              {isTeam ? `Team · ${project.teamSize}` : "Solo"}
            </span>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {project.year}
            </span>
          </div>

          <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--accent)] opacity-85 transition-transform group-hover:translate-x-0.5">
            Case study
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent)] sm:text-xl">
          {project.title}
          <span className="ml-2 text-sm font-medium text-[var(--text-muted)]">
            — {project.subtitle}
          </span>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.pitch}
        </p>

        <p className="mt-2.5 text-xs font-medium text-[var(--text-muted)]">
          <span className="text-[var(--text)]">Role:</span> {project.roleTitle}
        </p>

        {/* Bottom row: stack tags + quick action links */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)]/80 pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[var(--border)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div
            className="flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} source code on GitHub`}
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              <Github className="h-3.5 w-3.5" />
              Code
            </a>
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live demo`}
                className="inline-flex items-center gap-1 rounded-lg bg-[var(--accent-soft)] border border-[var(--accent-border)] px-2.5 py-1.5 text-xs font-semibold text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-white dark:hover:text-slate-950"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
