"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
  const manualTargetRef = useRef<string | null>(null);
  const manualTimerRef = useRef<number | null>(null);

  const clearManualLock = useCallback(() => {
    manualTargetRef.current = null;
    if (manualTimerRef.current !== null) {
      window.clearTimeout(manualTimerRef.current);
      manualTimerRef.current = null;
    }
  }, []);

  // Scroll-spy using viewport offset so tall sections (like Projects) are never skipped
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;

      if (manualTargetRef.current) {
        return;
      }

      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (scrollBottom >= docHeight - 2) {
        setActiveSection(sections[sections.length - 1].id);
        return;
      }

      const activationOffset = Math.max(120, Math.round(window.innerHeight * 0.25));
      let current = sections[0].id;

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= activationOffset) {
          current = section.id;
        } else {
          break;
        }
      }

      setActiveSection(current);
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    const handleScrollEnd = () => {
      if (!manualTargetRef.current) return;
      clearManualLock();
      scheduleUpdate();
    };

    const handleUserInterrupt = () => {
      if (!manualTargetRef.current) return;
      clearManualLock();
    };

    updateActiveSection();

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("scrollend", handleScrollEnd, { passive: true });
    window.addEventListener("wheel", handleUserInterrupt, { passive: true });
    window.addEventListener("touchstart", handleUserInterrupt, { passive: true });
    window.addEventListener("keydown", handleUserInterrupt);

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      clearManualLock();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("scrollend", handleScrollEnd);
      window.removeEventListener("wheel", handleUserInterrupt);
      window.removeEventListener("touchstart", handleUserInterrupt);
      window.removeEventListener("keydown", handleUserInterrupt);
    };
  }, [clearManualLock]);

  const handleNavigate = useCallback(
    (id: string) => {
      clearManualLock();
      manualTargetRef.current = id;
      setActiveSection(id);

      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      // Fallback unlock in case scrollend doesn't fire (e.g., already at target or older browser)
      manualTimerRef.current = window.setTimeout(() => {
        clearManualLock();
      }, 900);
    },
    [clearManualLock]
  );

  return (
    <MotionConfig reducedMotion="user">
      <MobileHeader activeSection={activeSection} onNavigate={handleNavigate} />

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:flex lg:gap-12 lg:px-10">
        {/* Sticky Left Index Rail (Desktop) */}
        <Sidebar activeSection={activeSection} onNavigate={handleNavigate} />

        {/* Scrollable Right Content Feed */}
        <main className="w-full space-y-24 py-12 sm:py-16 lg:min-w-0 lg:flex-1 lg:py-[clamp(1.5rem,4.5vh,4.5rem)]">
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
