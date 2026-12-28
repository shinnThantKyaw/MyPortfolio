"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { ARCHIVE_ITEMS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function ArchiveSection() {
  return (
    <section id="archive" className="scroll-mt-24">
      <SectionHeading
        index="04"
        title="Highlights Archive"
        subtitle="Notable hooks, modules, and smaller technical pieces extracted from my projects."
      />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[var(--shadow-card)]"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--bg-subtle)] font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                <th className="py-3 pl-5 pr-3 font-medium">Year</th>
                <th className="px-3 py-3 font-medium">Feature / Module</th>
                <th className="hidden px-3 py-3 font-medium sm:table-cell">
                  Built With
                </th>
                <th className="py-3 pl-3 pr-5 text-right font-medium">Links</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {ARCHIVE_ITEMS.map((item) => (
                <tr
                  key={item.title}
                  className="group transition-colors hover:bg-[var(--surface-hover)]"
                >
                  <td className="whitespace-nowrap py-3.5 pl-5 pr-3 align-top font-mono text-xs text-[var(--text-muted)]">
                    {item.year}
                  </td>
                  <td className="px-3 py-3.5 align-top">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                        {item.title}
                      </span>
                      <span className="rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                        {item.type}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                      {item.note}
                    </p>
                  </td>
                  <td className="hidden px-3 py-3.5 align-top sm:table-cell">
                    <div className="flex flex-wrap gap-1">
                      {item.builtWith.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="whitespace-nowrap py-3.5 pl-3 pr-5 text-right align-top">
                    <div className="inline-flex items-center gap-2">
                      {item.github && (
                        <a
                          href={item.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${item.title} on GitHub`}
                          className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {item.live && (
                        <a
                          href={item.live}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${item.title} live site`}
                          className="text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </section>
  );
}
