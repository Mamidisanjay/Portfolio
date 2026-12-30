"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  Workflow,
  X,
} from "lucide-react";
import { portfolioData, ProjectItem } from "@/data/portfolioData";
import { GithubIcon } from "@/components/BrandIcons";
import { useInteractiveTiltEnabled } from "@/hooks/useFinePointer";

interface ProjectsShowcaseBandProps {
  onOpenSimulator: (project: ProjectItem) => void;
  calmMode: boolean;
}

const FILTER_TABS: { id: "all" | ProjectItem["category"]; label: string }[] = [
  { id: "all", label: "All (6)" },
  { id: "ai", label: "AI / ML (2)" },
  { id: "fullstack", label: "Full Stack (2)" },
  { id: "data", label: "Data Eng (2)" },
];

function ProjectCardArtwork({ project }: { project: ProjectItem }) {
  if (project.image) {
    return (
      <div className="relative w-full h-full overflow-hidden">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover scale-[1.01] sm:group-hover:scale-[1.06] transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0F14] via-[#0C0F14]/25 to-black/25" />
      </div>
    );
  }

  // Bespoke Dark-Studio Visual for Platter (AI-First Full-Stack Platform)
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#140E09] via-[#1C120B] to-[#080A0F] overflow-hidden p-4 sm:p-5 flex items-center justify-center">
      <div
        aria-hidden="true"
        className="absolute -top-8 -right-8 w-44 h-44 rounded-full bg-[#F97316]/20 blur-2xl"
      />
      <div className="w-full max-w-[340px] space-y-2.5 sm:group-hover:scale-[1.03] transition-transform duration-500">
        <div className="rounded-xl bg-[#0C0F14]/92 border border-[#F97316]/30 p-3 shadow-2xl space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F97316] shadow-[0_0_8px_#F97316]" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#FBBF24]">
                Platter Platform
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-md bg-white/[0.06] font-mono text-[9px] text-[#D1D5DB]">
              Java 21 · Spring Boot
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5 pt-0.5">
            {["PostgreSQL", "Redis", "Elasticsearch"].map((store) => (
              <div
                key={store}
                className="rounded-lg bg-[#06070A]/90 border border-white/[0.08] px-2 py-1.5 text-center font-mono text-[9px] text-[#E5E7EB]"
              >
                {store}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-[#06070A]/92 border border-white/10 px-3 py-2 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] text-[#F59E0B]">
            <Workflow className="w-3 h-3" />
            <span>AI-First Workflow</span>
          </span>
          <span className="font-mono text-[9px] text-[#9CA3AF]">
            Spec → Agents → Verify
          </span>
        </div>
      </div>
    </div>
  );
}

function TiltProjectCard({
  project,
  index,
  isWide,
  onSelect,
  onOpenSimulator,
  interactive,
  staticMode,
}: {
  project: ProjectItem;
  index: number;
  isWide: boolean;
  onSelect: (project: ProjectItem) => void;
  onOpenSimulator: (project: ProjectItem) => void;
  interactive: boolean;
  staticMode: boolean;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const springX = useSpring(mouseX, { stiffness: 160, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 160, damping: 22 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5]);
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, rgba(249, 115, 22, 0.16), transparent 68%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x - 0.5);
    mouseY.set(y - 0.5);
    glareX.set(x * 100);
    glareY.set(y * 100);
  };

  const handleLeave = () => {
    if (!interactive) return;
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      layout
      initial={
        staticMode
          ? false
          : {
              opacity: 0,
              y: 28,
              rotateY: index % 2 === 0 ? -7 : 7,
              rotateX: 7,
              scale: 0.96,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
        rotateY: 0,
        rotateX: 0,
        scale: 1,
      }}
      viewport={{ once: true, amount: 0.14 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16, delay: 0 } }}
      transition={{
        duration: 0.65,
        delay: (index % 3) * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={interactive ? handleMove : undefined}
      onMouseLeave={interactive ? handleLeave : undefined}
      style={
        interactive
          ? {
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }
          : undefined
      }
      className="group relative preserve-3d rounded-3xl glass-surface hover:border-[#F97316]/45 overflow-hidden flex flex-col justify-between transition-colors duration-300"
    >
      {interactive && (
        <motion.div
          aria-hidden="true"
          style={{ background: glareBg }}
          className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      )}

      {/* Visual Showcase Header */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Open ${project.shortTitle} details`}
        className={`relative preserve-3d w-full overflow-hidden border-b border-white/[0.06] cursor-pointer text-left block ${
          isWide ? "h-56 sm:h-64 lg:h-72" : "h-48 sm:h-52 lg:h-56"
        }`}
      >
        <div className="w-full h-full sm:group-hover:[transform:translateZ(18px)] transition-transform duration-500">
          <ProjectCardArtwork project={project} />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full sm:group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
        />

        <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2 sm:group-hover:[transform:translateZ(30px)] transition-transform duration-500">
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F97316] to-[#D97706] text-[#06070A] font-mono text-xs font-bold flex items-center justify-center shadow-[0_6px_18px_rgba(249,115,22,0.45)]">
            {project.index}
          </span>

          <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-[#06070A]/80 backdrop-blur-md border border-white/12 text-[#E5E7EB]">
            {project.statusLabel}
          </span>
        </div>
      </button>

      {/* Card Body */}
      <div
        className={`relative z-10 flex-1 flex flex-col justify-between gap-4 ${
          isWide ? "p-6 sm:p-7" : "p-5 sm:p-6"
        }`}
      >
        <div className="space-y-2">
          <h3 className="font-[family-name:var(--font-editorial)] text-xl sm:text-[22px] font-bold text-[#F7F4ED] group-hover:text-[#FBBF24] transition-colors leading-snug">
            {project.shortTitle}
          </h3>
          <p className="text-xs sm:text-[13px] text-[#9CA3AF] leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Highlight Metrics Row (when verified metrics exist) */}
        {project.metrics && (
          <div className="grid grid-cols-3 gap-1.5">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl bg-[#06070A]/80 border border-white/[0.07] px-2.5 py-2 text-center"
              >
                <div className="font-mono text-xs font-bold text-[#FBBF24]">
                  {m.value}
                </div>
                <div className="font-mono text-[9.5px] text-[#9CA3AF] truncate">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-full text-[10.5px] font-mono bg-[#06070A]/80 border border-white/[0.08] text-[#D1D5DB]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2.5 py-1 rounded-full text-[10.5px] font-mono bg-[#F97316]/10 border border-[#F97316]/25 text-[#FBBF24]">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/[0.07]">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-3.5 sm:px-4 rounded-full text-[11.5px] sm:text-xs font-semibold bg-[#F97316]/12 border border-[#F97316]/35 text-[#FBBF24] hover:bg-[#F97316]/22 hover:border-[#F97316]/60 active:scale-[0.97] transition-all cursor-pointer group/btn"
          >
            <span>Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </button>

          <div className="flex items-center gap-2">
            {project.supportsSimulator && project.liveUrl && (
              <button
                type="button"
                onClick={() => onOpenSimulator(project)}
                title="Open live demo preview"
                className="inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-3.5 rounded-full text-[11.5px] sm:text-xs font-medium bg-[#06070A]/85 border border-white/15 text-[#F7F4ED] hover:border-[#F97316]/60 hover:text-[#FBBF24] active:scale-[0.97] transition-all cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-[#F97316]" />
                <span>Live Demo</span>
              </button>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.shortTitle} GitHub repository`}
              className="group w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#06070A]/85 border border-white/15 flex items-center justify-center text-[#9CA3AF] hover:text-white hover:border-white/40 hover:bg-[#181717] active:scale-[0.96] transition-all"
            >
              <GithubIcon size={15} />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsShowcaseBand({
  onOpenSimulator,
  calmMode,
}: ProjectsShowcaseBandProps) {
  const prefersReduced = useReducedMotion();
  const interactive = useInteractiveTiltEnabled(calmMode);
  const staticMode = Boolean(prefersReduced) || calmMode;

  const [activeFilter, setActiveFilter] = useState<
    "all" | ProjectItem["category"]
  >("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const visibleProjects =
    activeFilter === "all"
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === activeFilter);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="section-edge relative scroll-mt-[72px] pt-8 pb-10 sm:pt-9 sm:pb-12 lg:pt-8 lg:pb-12 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/4 right-0 w-[340px] sm:w-[520px] h-[340px] sm:h-[420px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.09),transparent_70%)] blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-[1260px] 2xl:max-w-[1360px] mx-auto px-4 min-[390px]:px-5 sm:px-8 space-y-5 sm:space-y-6">
        {/* Editorial Chapter Header + Category Filters */}
        <motion.div
          initial={staticMode ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/[0.07] pb-4"
        >
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#F59E0B]">
              <span>03. Selected Works</span>
            </div>

            <h2 className="font-[family-name:var(--font-editorial)] font-bold text-[clamp(1.75rem,4.5vw,2.875rem)] leading-[1.08] tracking-tight text-[#F7F4ED]">
              Six Engineered{" "}
              <span className="bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#F59E0B] bg-clip-text text-transparent">
                Projects.
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-full glass-surface self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "text-[#06070A] font-semibold"
                      : "text-[#9CA3AF] hover:text-[#F7F4ED]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F97316] to-[#F59E0B]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Adaptive Grid: 3-col for All (6), full-width 2-col when filtered (2) */}
        <motion.div
          layout
          className={`grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 perspective-1200 ${
            activeFilter === "all" ? "lg:grid-cols-3" : ""
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <TiltProjectCard
                key={project.id}
                project={project}
                index={idx}
                isWide={activeFilter !== "all"}
                onSelect={setSelectedProject}
                onOpenSimulator={onOpenSimulator}
                interactive={interactive}
                staticMode={staticMode}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Detailed Project Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6 pb-[max(0.75rem,env(safe-area-inset-bottom))] perspective-1200"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedProject.title} details`}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 22, rotateX: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12, rotateX: -4 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              className="w-full max-w-3xl rounded-3xl glass-surface bg-[#0C0F14]/95 p-5 sm:p-8 space-y-5 shadow-2xl max-h-[90dvh] overflow-y-auto overscroll-contain"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono text-xs text-[#F97316]">
                    {selectedProject.index} {"//"} {selectedProject.categoryLabel}{" "}
                    · {selectedProject.statusLabel}
                  </span>
                  <h3 className="font-[family-name:var(--font-editorial)] text-xl sm:text-3xl font-bold text-[#F7F4ED] mt-1">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#9CA3AF] mt-0.5">
                    {selectedProject.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#9CA3AF] hover:text-[#F7F4ED] hover:border-[#F97316]/60 transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
                {selectedProject.description}
              </p>

              {/* Verified Metrics */}
              {selectedProject.metrics && (
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
                  {selectedProject.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl bg-[#06070A]/85 border border-[#F97316]/25 p-3 sm:p-4 text-center"
                    >
                      <div className="font-mono text-lg sm:text-xl font-bold text-[#FBBF24]">
                        {m.value}
                      </div>
                      <div className="text-xs font-semibold text-[#F7F4ED] mt-0.5">
                        {m.label}
                      </div>
                      {m.sublabel && (
                        <div className="font-mono text-[10px] text-[#9CA3AF] mt-0.5">
                          {m.sublabel}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Platter AI-First Development Workflow */}
              {selectedProject.aiFirstWorkflow && (
                <div className="rounded-2xl bg-[#06070A]/85 border border-[#F97316]/30 p-4 sm:p-5 space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#F59E0B]">
                    <Workflow className="w-4 h-4" />
                    <span>AI-First Development Workflow</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                    {selectedProject.aiFirstWorkflow.map((step, i) => (
                      <React.Fragment key={step}>
                        <span className="px-2.5 py-1 rounded-lg bg-[#0C0F14] border border-white/10 font-mono text-[10.5px] sm:text-[11px] text-[#F7F4ED]">
                          {step}
                        </span>
                        {i < selectedProject.aiFirstWorkflow!.length - 1 && (
                          <ArrowRight className="w-3 h-3 text-[#F97316] shrink-0" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}

              {/* Actual Databricks Repository Screenshot */}
              {selectedProject.realScreenshot && (
                <div className="rounded-2xl bg-[#06070A]/85 border border-white/10 p-3 space-y-2">
                  <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-white/10">
                    <Image
                      src={selectedProject.realScreenshot.src}
                      alt={selectedProject.realScreenshot.caption}
                      fill
                      className="object-contain bg-[#06070A]"
                    />
                  </div>
                  <p className="font-mono text-[11px] text-[#9CA3AF] text-center">
                    {selectedProject.realScreenshot.caption}
                  </p>
                </div>
              )}

              {/* Key Features */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#F59E0B] mb-2.5">
                  Key Contributions
                </h4>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {selectedProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#F7F4ED]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#F97316] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Architecture Highlights */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#F59E0B] mb-2.5">
                  Architecture &amp; Engineering Notes
                </h4>
                <div className="grid sm:grid-cols-3 gap-2.5">
                  {selectedProject.architectureHighlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl bg-[#06070A]/80 border border-white/[0.08] p-3.5 space-y-1"
                    >
                      <div className="text-xs font-semibold text-[#FBBF24]">
                        {item.label}
                      </div>
                      <p className="text-[11.5px] text-[#9CA3AF] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-wider text-[#F59E0B] mb-2.5">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full text-xs font-mono bg-[#06070A] border border-white/12 text-[#D1D5DB]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 pt-3 border-t border-white/10">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-4 sm:px-5 rounded-full text-xs font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A] ring-1 ring-inset ring-white/25 active:scale-[0.97] transition"
                >
                  <GithubIcon size={14} />
                  <span>GitHub Repository</span>
                </a>

                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-4 rounded-full text-xs font-medium border border-white/15 bg-[#06070A] text-[#F7F4ED] hover:border-[#F97316]/60 active:scale-[0.97] transition"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#F97316]" />
                  </a>
                )}

                {selectedProject.supportsSimulator &&
                  selectedProject.liveUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        const target = selectedProject;
                        setSelectedProject(null);
                        onOpenSimulator(target);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 h-9 sm:h-10 px-4 rounded-full text-xs font-medium border border-white/15 bg-[#06070A] text-[#F7F4ED] hover:border-[#F97316]/60 active:scale-[0.97] transition cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-[#F97316]" />
                      <span>Preview</span>
                    </button>
                  )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
