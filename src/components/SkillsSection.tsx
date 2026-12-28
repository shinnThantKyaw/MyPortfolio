"use client";

import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24">
      <SectionHeading
        index="03"
        title="Skills & Tools"
        subtitle="Frontend-first, with practical experience integrating APIs, databases, and authentication."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {SKILL_GROUPS.map((group, idx) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.4,
              delay: idx * 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[var(--shadow-card)] transition-colors hover:border-[var(--accent-border)]"
          >
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-bold text-[var(--text)]">
                {group.category}
              </h3>
              {group.note && (
                <span className="font-mono text-[10px] text-[var(--accent)]">
                  {group.note}
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
