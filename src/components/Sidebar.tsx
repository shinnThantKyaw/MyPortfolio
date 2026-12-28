"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

export interface NavItem {
  id: string;
  index: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "about", index: "01", label: "About" },
  { id: "projects", index: "02", label: "Projects" },
  { id: "skills", index: "03", label: "Skills" },
  { id: "archive", index: "04", label: "Archive" },
  { id: "contact", index: "05", label: "Contact" },
];

interface SidebarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function Sidebar({ activeSection, onNavigate }: SidebarProps) {
  return (
    <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-[36%] lg:shrink-0 lg:flex-col lg:justify-between lg:overflow-x-hidden lg:overflow-y-auto lg:py-[clamp(1.5rem,4.5vh,4.5rem)] lg:pr-8">
      <div>
        {/* Identity & availability */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-[clamp(0.75rem,2vh,1.25rem)] inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            {PROFILE.availability}
          </div>

          <h1 className="text-[clamp(1.9rem,4.4vh,2.7rem)] font-extrabold leading-[1.08] tracking-tight text-[var(--text)]">
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("about");
              }}
              className="transition-colors hover:text-[var(--accent)]"
            >
              {PROFILE.name}
            </a>
          </h1>
          <p className="mt-[clamp(0.35rem,1vh,0.625rem)] text-[clamp(1rem,2.1vh,1.125rem)] font-semibold text-[var(--accent)]">
            {PROFILE.role}
          </p>
          <p className="mt-[clamp(0.5rem,1.5vh,1rem)] max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
            {PROFILE.tagline}
          </p>
        </motion.div>

        {/* Scroll-spy Index Navigation */}
        <motion.nav
          aria-label="In-page navigation"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-[clamp(1.25rem,3.8vh,3rem)]"
        >
          <ul className="flex flex-col items-start space-y-0.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className={`group inline-flex w-fit items-center gap-3 rounded-lg py-[clamp(0.3rem,0.85vh,0.48rem)] pr-3 text-sm transition-colors ${
                      isActive
                        ? "font-semibold text-[var(--text)]"
                        : "font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    <span className="relative flex h-px w-8 shrink-0 items-center">
                      <span
                        className={`h-px transition-all duration-200 ${
                          isActive
                            ? "w-8 bg-[var(--accent)]"
                            : "w-5 bg-[var(--border-strong)] group-hover:w-7 group-hover:bg-[var(--text-muted)]"
                        }`}
                      />
                      {isActive && (
                        <motion.span
                          layoutId="sidebar-nav-indicator"
                          className="absolute inset-y-[-1px] left-0 right-0 rounded-full bg-[var(--accent)]"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                        />
                      )}
                    </span>
                    <span
                      className={`font-mono text-[11px] tracking-wider transition-opacity ${
                        isActive
                          ? "text-[var(--accent)] opacity-100"
                          : "text-[var(--accent)] opacity-65 group-hover:opacity-100"
                      }`}
                    >
                      {item.index}
                    </span>
                    <span className="text-xs uppercase tracking-wide">
                      {item.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </motion.nav>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-[clamp(1.1rem,3vh,2.5rem)] flex flex-wrap items-center gap-3"
        >
          <motion.a
            href={PROFILE.resumePath}
            download="Shin-Thant-Kyaw-Resume.pdf"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 450, damping: 24 }}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-hover)] dark:text-slate-950"
          >
            <Download className="h-4 w-4" />
            Resume
          </motion.a>
          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("contact");
            }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 450, damping: 24 }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
          >
            Let&apos;s talk
            <ArrowUpRight className="h-4 w-4" />
          </motion.a>
        </motion.div>
      </div>

      {/* Bottom utility bar: socials + theme toggle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="mt-[clamp(1rem,2.5vh,2rem)] flex shrink-0 items-center justify-between border-t border-[var(--border)] pt-[clamp(0.75rem,2vh,1.5rem)]"
      >
        <div className="flex items-center gap-2">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-[var(--text-muted)] transition-colors hover:border-[var(--border)] hover:bg-[var(--surface)] hover:text-[var(--accent)]"
          >
            <Github className="h-[18px] w-[18px]" />
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-[var(--text-muted)] transition-colors hover:border-[var(--border)] hover:bg-[var(--surface)] hover:text-[var(--accent)]"
          >
            <Linkedin className="h-[18px] w-[18px]" />
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label="Send email"
            title={PROFILE.email}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-transparent text-[var(--text-muted)] transition-colors hover:border-[var(--border)] hover:bg-[var(--surface)] hover:text-[var(--accent)]"
          >
            <Mail className="h-[18px] w-[18px]" />
          </a>
        </div>

        <ThemeToggle />
      </motion.div>
    </aside>
  );
}
