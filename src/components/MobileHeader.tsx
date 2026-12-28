"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { NAV_ITEMS } from "./Sidebar";
import { ThemeToggle } from "./ThemeToggle";

interface MobileHeaderProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function MobileHeader({ activeSection, onNavigate }: MobileHeaderProps) {
  const [open, setOpen] = useState(false);

  const handleSelect = (id: string) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md lg:hidden">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            handleSelect("about");
          }}
          className="text-sm font-bold tracking-tight text-[var(--text)]"
        >
          {PROFILE.name}
          <span className="ml-2 hidden font-mono text-[11px] font-medium text-[var(--accent)] sm:inline">
            / {PROFILE.role}
          </span>
        </a>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-[var(--border)] bg-[var(--surface)]"
          >
            <div className="mx-auto max-w-3xl space-y-1 px-5 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                      isActive
                        ? "bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
                    }`}
                  >
                    <span className="font-mono text-xs text-[var(--accent)]">
                      {item.index}
                    </span>
                    {item.label}
                  </button>
                );
              })}
              <div className="pt-2">
                <a
                  href={PROFILE.resumePath}
                  download="Shin-Thant-Kyaw-Resume.pdf"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white dark:text-slate-950"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
