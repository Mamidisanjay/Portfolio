"use client";

import React from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Brain,
  Code2,
  Container,
  Cpu,
  Database,
  Flame,
  Layers,
  Server,
  Terminal,
  Wrench,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { useInteractiveTiltEnabled } from "@/hooks/useFinePointer";
import { LiveVibeWidget } from "./LiveVibeWidget";
import { assetPath } from "@/lib/assetPath";

interface AboutAndSkillsBandProps {
  calmMode: boolean;
}

const FOCUS_PILLARS = [
  {
    icon: Code2,
    title: "Full-Stack Systems",
    desc: "Java Spring Boot, React, TypeScript, and MERN apps with secure REST APIs.",
  },
  {
    icon: Cpu,
    title: "AI & Computer Vision",
    desc: "Deep learning, forgery detection, CNNs, and Grad-CAM explainability.",
  },
  {
    icon: Layers,
    title: "Data Engineering",
    desc: "Databricks, PySpark, Delta Lake, Auto Loader, and Medallion pipelines.",
  },
];

function SkillIconGlyph({ id }: { id: string }) {
  switch (id) {
    case "java":
      return <Terminal className="w-5 h-5 text-[#F97316]" />;
    case "python":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
          <path
            d="M12 3c-2.8 0-4.5 1.1-4.5 3.2V8h4.6v1H6.2C4.3 9 3 10.4 3 12.8c0 2.3 1.2 3.7 3.1 3.7h1.4v-2.1c0-1.9 1.5-3.4 3.5-3.4h4.5c1.5 0 2.5-1 2.5-2.4V6.2C18 4.1 15.8 3 12 3Zm-1.8 1.9a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
            fill="#60A5FA"
          />
          <path
            d="M12 21c2.8 0 4.5-1.1 4.5-3.2V16h-4.6v-1h5.9c1.9 0 3.2-1.4 3.2-3.8 0-2.3-1.2-3.7-3.1-3.7h-1.4v2.1c0 1.9-1.5 3.4-3.5 3.4H8.5c-1.5 0-2.5 1-2.5 2.4v2.4C6 19.9 8.2 21 12 21Zm1.8-1.9a.8.8 0 1 1 0-1.6.8.8 0 0 1 0-1.6Z"
            fill="#FBBF24"
          />
        </svg>
      );
    case "react":
      return (
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6 text-[#38BDF8]"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.2"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="10"
            ry="4.2"
            transform="rotate(120 12 12)"
          />
        </svg>
      );
    case "spring":
      return <Server className="w-5 h-5 text-[#34D399]" />;
    case "ml":
      return <Brain className="w-5 h-5 text-[#FBBF24]" />;
    case "databricks":
      return <Flame className="w-5 h-5 text-[#F97316]" />;
    case "sql":
      return <Database className="w-5 h-5 text-[#F59E0B]" />;
    case "docker":
      return <Container className="w-5 h-5 text-[#38BDF8]" />;
    case "node":
      return <Wrench className="w-5 h-5 text-[#34D399]" />;
    default:
      return null;
  }
}

function TiltBentoCard({
  children,
  className = "",
  delay = 0,
  interactive,
  staticMode,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  interactive: boolean;
  staticMode: boolean;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const springX = useSpring(mouseX, { stiffness: 150, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 22 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5]);
  const glareBg = useMotionTemplate`radial-gradient(360px circle at ${glareX}% ${glareY}%, rgba(249, 115, 22, 0.14), transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x - 0.5);
    mouseY.set(y - 0.5);
    glareX.set(x * 100);
    glareY.set(y * 100);
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={
        staticMode ? false : { opacity: 0, y: 30, rotateX: 9, scale: 0.97 }
      }
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={interactive ? handleMouseMove : undefined}
      onMouseLeave={interactive ? handleMouseLeave : undefined}
      style={
        interactive
          ? {
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }
          : { transformOrigin: "center bottom" }
      }
      className={`group relative rounded-3xl glass-surface overflow-hidden transition-colors duration-300 hover:border-[#F97316]/35 ${className}`}
    >
      {interactive && (
        <motion.div
          aria-hidden="true"
          style={{ background: glareBg }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      )}
      {children}
    </motion.div>
  );
}

export function AboutAndSkillsBand({ calmMode }: AboutAndSkillsBandProps) {
  const prefersReduced = useReducedMotion();
  const interactive = useInteractiveTiltEnabled(calmMode);
  const staticMode = Boolean(prefersReduced) || calmMode;

  return (
    <section
      id="about"
      className="section-edge relative scroll-mt-[72px] pt-8 pb-10 sm:pt-9 sm:pb-12 lg:pt-8 lg:pb-12 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[520px] sm:w-[780px] h-[360px] sm:h-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.08),transparent_70%)] blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-[1260px] 2xl:max-w-[1360px] mx-auto px-4 min-[390px]:px-5 sm:px-8 space-y-5 sm:space-y-6">
        {/* Top Editorial Chapter Header */}
        <motion.div
          initial={staticMode ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.07] pb-4"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#F59E0B]">
              <span>01. About Me</span>
            </div>
            <h2 className="font-[family-name:var(--font-editorial)] text-[clamp(1.75rem,4.5vw,2.875rem)] font-bold leading-[1.08] tracking-tight text-[#F7F4ED]">
              Engineering with{" "}
              <span className="bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#F59E0B] bg-clip-text text-transparent">
                Precision.
              </span>
            </h2>
          </div>
        </motion.div>

        {/* ROW 1: Original 3D Monochrome Portrait Stage + Editorial Bio Bento */}
        <div className="grid lg:grid-cols-12 gap-5 sm:gap-6 items-stretch perspective-1200">
          {/* Left Column: 3D Monochrome Portrait Stage Card */}
          <TiltBentoCard
            interactive={interactive}
            staticMode={staticMode}
            className="lg:col-span-5 min-h-[380px] sm:min-h-[460px] flex flex-col items-center justify-center p-6 sm:p-8"
          >
            {/* Volumetric Breathing Glow */}
            <motion.div
              aria-hidden="true"
              animate={
                staticMode
                  ? undefined
                  : { scale: [1, 1.08, 1], opacity: [0.75, 1, 0.75] }
              }
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 m-auto w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.26),rgba(245,158,11,0.08)_50%,transparent_72%)] blur-2xl pointer-events-none"
            />

            {/* Background 3D Tilted Orbital Halo Rings */}
            <div
              aria-hidden="true"
              style={interactive ? { transform: "translateZ(-18px)" } : undefined}
              className="absolute inset-0 flex items-center justify-center pointer-events-none preserve-3d"
            >
              <div
                className="w-[250px] h-[250px] min-[390px]:w-[290px] min-[390px]:h-[290px] sm:w-[340px] sm:h-[340px] preserve-3d"
                style={{ transform: "rotateX(68deg) rotateY(-16deg)" }}
              >
                <motion.div
                  animate={staticMode ? undefined : { rotateZ: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                  className="relative w-full h-full rounded-full border border-[#F97316]/55 shadow-[0_0_28px_rgba(249,115,22,0.28)]"
                >
                  <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#FDE68A] shadow-[0_0_14px_3px_rgba(249,115,22,0.9)]" />
                </motion.div>
              </div>

              <div
                className="absolute w-[220px] h-[220px] min-[390px]:w-[255px] min-[390px]:h-[255px] sm:w-[300px] sm:h-[300px] preserve-3d"
                style={{ transform: "rotateX(70deg) rotateY(18deg)" }}
              >
                <motion.div
                  animate={staticMode ? undefined : { rotateZ: -360 }}
                  transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
                  className="w-full h-full rounded-full border border-white/20"
                />
              </div>
            </div>

            {/* 3D Depth Stack: Centered Portrait + Motto Directly Below */}
            <motion.div
              initial={
                staticMode
                  ? false
                  : { opacity: 0, y: 24, rotateX: 14, rotateY: -10, scale: 0.94 }
              }
              whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: "spring", stiffness: 130, damping: 20 }}
              className="relative z-10 flex flex-col items-center justify-center gap-3 sm:gap-4 preserve-3d"
            >
              <motion.div
                whileHover={interactive ? { scale: 1.045, y: -6 } : undefined}
                transition={{ type: "spring", stiffness: 240, damping: 20 }}
                style={interactive ? { transform: "translateZ(42px)" } : undefined}
                className="relative mx-auto w-[210px] min-[390px]:w-[245px] sm:w-[270px] aspect-[3/4]"
              >
                <Image
                  src={assetPath("/images/sanjay-mono.png")}
                  alt="Jaya Naga Sanjay Mamidi monochrome portrait"
                  fill
                  unoptimized
                  sizes="(max-width: 390px) 210px, (max-width: 1024px) 270px, 280px"
                  className="object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.88)]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#0C0F14] via-[#0C0F14]/50 to-transparent pointer-events-none"
                />
              </motion.div>

              <motion.div
                initial={staticMode ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.55,
                  delay: 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={interactive ? { transform: "translateZ(64px)" } : undefined}
                className="text-center pointer-events-none select-none pt-1"
              >
                <div className="font-[family-name:var(--font-script)] text-2xl sm:text-[32px] leading-tight text-[#F7F4ED] drop-shadow-[0_4px_14px_rgba(0,0,0,0.9)]">
                  Dream Big{" "}
                  <span className="text-[#F59E0B]">Code Bigger</span>
                </div>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 12"
                  className="w-36 sm:w-44 h-2.5 mx-auto mt-0.5 text-[#F97316]"
                >
                  <motion.path
                    d="M6 8 Q 90 1 174 7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    initial={staticMode ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: 0.25, ease: "easeOut" }}
                  />
                </svg>
              </motion.div>
            </motion.div>
          </TiltBentoCard>

          {/* Right Column: Editorial Bio + Stats Strip + Live Vibe + Focus Pillars */}
          <TiltBentoCard
            delay={0.08}
            interactive={interactive}
            staticMode={staticMode}
            className="lg:col-span-7 p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-5 sm:gap-6"
          >
            <div className="space-y-4 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F97316]/10 border border-[#F97316]/25 text-xs font-medium text-[#FBBF24]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
                <span>Who I Am</span>
              </div>

              <h3 className="text-[clamp(1.375rem,3.5vw,2.125rem)] font-bold leading-[1.18] tracking-tight text-[#F7F4ED]">
                A Developer Focused on Practical{" "}
                <span className="text-[#F97316]">Engineering.</span>
              </h3>

              <p className="text-sm sm:text-[15.5px] text-[#9CA3AF] leading-[1.78]">
                {portfolioData.personal.aboutCardBio}
              </p>
            </div>

            <div className="relative z-10">
              <LiveVibeWidget />
            </div>

            <div className="grid sm:grid-cols-3 gap-2.5 sm:gap-3.5 relative z-10">
              {FOCUS_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl bg-[#06070A]/75 border border-white/[0.07] p-3.5 sm:p-4 flex sm:flex-col items-start gap-3 sm:gap-2 hover:border-[#F97316]/40 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#F97316]/10 border border-[#F97316]/25 flex items-center justify-center text-[#F97316] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-[#F7F4ED]">
                        {pillar.title}
                      </div>
                      <p className="text-[11.5px] text-[#9CA3AF] leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </TiltBentoCard>
        </div>

        {/* ROW 2: Dedicated Skills Showcase Band */}
        <div
          id="skills"
          className="scroll-mt-[92px] sm:scroll-mt-[96px] rounded-3xl glass-surface p-5 sm:p-8 lg:p-10 relative overflow-hidden space-y-8 sm:space-y-10"
        >
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#F59E0B]/[0.07] blur-3xl pointer-events-none"
          />

          <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
            <motion.div
              initial={staticMode ? false : { opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-4 space-y-4"
            >
              <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#F59E0B]">
                <span>02. Technical Arsenal</span>
              </div>

              <h3 className="font-[family-name:var(--font-editorial)] text-[clamp(1.5rem,3.5vw,2rem)] font-bold text-[#F7F4ED] leading-tight">
                My Core <span className="text-[#F97316]">Skills</span>
              </h3>

              <p className="text-sm text-[#9CA3AF] leading-relaxed">
                Technologies I use across full-stack platforms, deep learning
                systems, and Databricks data lakehouse pipelines.
              </p>
            </motion.div>

            {/* 3x3 Interactive 3D Matrix */}
            <div className="lg:col-span-8 grid grid-cols-3 gap-2.5 sm:gap-4 perspective-1200">
              {portfolioData.homeSkills.map((skill, idx) => {
                const waveDelay = ((idx % 3) + Math.floor(idx / 3)) * 0.065;
                return (
                  <motion.div
                    key={skill.id}
                    initial={
                      staticMode
                        ? false
                        : {
                            opacity: 0,
                            y: 24,
                            rotateX: 20,
                            rotateY: -16,
                            scale: 0.9,
                          }
                    }
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      rotateX: 0,
                      rotateY: 0,
                      scale: 1,
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: waveDelay,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={
                      interactive
                        ? {
                            y: -8,
                            rotateX: 10,
                            rotateY: -8,
                            scale: 1.03,
                            transition: {
                              type: "spring",
                              stiffness: 320,
                              damping: 20,
                            },
                          }
                        : undefined
                    }
                    className="group relative preserve-3d rounded-2xl bg-[#06070A]/80 border border-white/[0.08] p-3 sm:p-5 flex flex-col items-center justify-center text-center gap-2 sm:gap-3 hover:border-[#F97316]/55 hover:bg-[#0C0F14] hover:shadow-[0_18px_38px_rgba(249,115,22,0.16)] transition-colors"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#0C0F14] border border-white/10 flex items-center justify-center shadow-inner sm:group-hover:[transform:translateZ(24px)_scale(1.1)] group-hover:border-[#F97316]/55 group-hover:shadow-[0_10px_22px_rgba(249,115,22,0.25)] transition-all duration-300">
                      <SkillIconGlyph id={skill.id} />
                    </div>
                    <span className="text-[11px] sm:text-[13px] leading-tight font-medium text-[#D1D5DB] group-hover:text-[#F7F4ED] sm:group-hover:[transform:translateZ(14px)] transition-all duration-300">
                      {skill.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
