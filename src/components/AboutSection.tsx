"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

interface AboutSectionProps {
  onNavigate: (id: string) => void;
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  return (
    <section id="about" className="scroll-mt-24">
      {/* Compact hero shown only on mobile/tablet (desktop uses sticky Sidebar) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="mb-10 lg:hidden"
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
          </span>
          {PROFILE.availability}
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
          {PROFILE.name}
        </h1>
        <p className="mt-1.5 text-base font-semibold text-[var(--accent)]">
          {PROFILE.role}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
          {PROFILE.tagline}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={PROFILE.resumePath}
            download="Shin-Thant-Kyaw-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white dark:text-slate-950"
          >
            <Download className="h-4 w-4" />
            Resume
          </a>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("projects");
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-secondary)]"
          >
            View projects
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <div className="flex items-center gap-1">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--accent)]"
            >
              <Github className="h-[18px] w-[18px]" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--accent)]"
            >
              <Linkedin className="h-[18px] w-[18px]" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-muted)] hover:bg-[var(--surface)] hover:text-[var(--accent)]"
            >
              <Mail className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>
      </motion.div>

      <SectionHeading index="01" title="About" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-4 text-[15px] leading-relaxed text-[var(--text-secondary)]"
      >
        {PROFILE.about.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </motion.div>

      {/* Quick stat strip */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
      >
        {PROFILE.highlights.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--accent-border)]"
          >
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
              {item.label}
            </p>
            <p className="mt-1 text-base font-bold text-[var(--text)]">
              {item.value}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
