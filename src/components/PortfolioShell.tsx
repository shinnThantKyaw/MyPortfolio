"use client";

import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { PROFILE, type Project } from "@/data/portfolio";
import { AboutSection } from "./AboutSection";
import { ArchiveSection } from "./ArchiveSection";
import { ContactSection } from "./ContactSection";
import { MobileHeader } from "./MobileHeader";
import { ProjectModal } from "./ProjectModal";
import { ProjectsSection } from "./ProjectsSection";
import { NAV_ITEMS, Sidebar } from "./Sidebar";
import { SkillsSection } from "./SkillsSection";

export function PortfolioShell() {
  const [activeSection, setActiveSection] = useState<string>("about");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Scroll-spy using IntersectionObserver
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <MobileHeader activeSection={activeSection} onNavigate={handleNavigate} />

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:flex lg:gap-12 lg:px-10">
        {/* Sticky Left Index Rail (Desktop) */}
        <Sidebar activeSection={activeSection} onNavigate={handleNavigate} />

        {/* Scrollable Right Content Feed */}
        <main className="w-full space-y-24 py-12 sm:py-16 lg:w-[62%] lg:py-20">
          <AboutSection onNavigate={handleNavigate} />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <SkillsSection />
          <ArchiveSection />
          <ContactSection />

          <footer className="border-t border-[var(--border)] pt-8 text-xs text-[var(--text-muted)]">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <p>
                © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js,
                Tailwind CSS &amp; Framer Motion.
              </p>
              <p className="font-mono text-[11px]">{PROFILE.location}</p>
            </div>
          </footer>
        </main>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </MotionConfig>
  );
}
