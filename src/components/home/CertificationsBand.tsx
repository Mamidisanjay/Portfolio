"use client";

import React, { useState } from "react";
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
  Award,
  BadgeCheck,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { portfolioData } from "@/data/portfolioData";
import { useInteractiveTiltEnabled } from "@/hooks/useFinePointer";

interface CertificationsBandProps {
  calmMode: boolean;
}

export function CertificationsBand({ calmMode }: CertificationsBandProps) {
  const prefersReduced = useReducedMotion();
  const interactive = useInteractiveTiltEnabled(calmMode);
  const staticMode = Boolean(prefersReduced) || calmMode;

  const [activeId, setActiveId] = useState<string>(
    portfolioData.certifications[0].id
  );

  const activeCert =
    portfolioData.certifications.find((c) => c.id === activeId) ??
    portfolioData.certifications[0];

  const isSap = activeCert.accent === "sap";
  const isOracle = activeCert.accent === "oracle";
  const isSmartInternz = activeCert.id === "mern-smartinternz";

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const springX = useSpring(mouseX, { stiffness: 150, damping: 22 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 22 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4, 4]);
  const glareBg = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, ${
    isSap
      ? "rgba(56, 189, 248, 0.16)"
      : isOracle
        ? "rgba(199, 70, 52, 0.16)"
        : "rgba(249, 115, 22, 0.14)"
  }, transparent 68%)`;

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
    <section
      id="certifications"
      className="section-edge relative scroll-mt-[72px] pt-8 pb-10 sm:pt-9 sm:pb-12 lg:pt-8 lg:pb-12 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/3 right-0 w-[340px] sm:w-[500px] h-[300px] sm:h-[360px] rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.08),transparent_70%)] blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-[1260px] 2xl:max-w-[1360px] mx-auto px-4 min-[390px]:px-5 sm:px-8 space-y-5 sm:space-y-6">
        {/* Editorial Chapter Header */}
        <motion.div
          initial={staticMode ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.07] pb-4"
        >
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#F59E0B]">
              <span>05. Certifications</span>
            </div>
            <h2 className="font-[family-name:var(--font-editorial)] font-bold text-[clamp(1.75rem,4.5vw,2.75rem)] leading-[1.08] tracking-tight text-[#F7F4ED]">
              Verified{" "}
              <span className="bg-gradient-to-r from-[#F97316] via-[#FB923C] to-[#F59E0B] bg-clip-text text-transparent">
                Credentials.
              </span>
            </h2>
          </div>
        </motion.div>

        {/* Interactive Split Showcase */}
        <div className="grid lg:grid-cols-12 gap-5 sm:gap-6 items-stretch perspective-1200">
          {/* Left Selector Rail (4 Certifications) */}
          <div
            role="tablist"
            aria-label="Certifications selector"
            className="lg:col-span-5 flex flex-col justify-between gap-2.5"
          >
            {portfolioData.certifications.map((cert, idx) => {
              const isActive = cert.id === activeCert.id;
              const isLightLogo =
                cert.id === "oracle-genai" || cert.id === "mern-smartinternz";
              return (
                <motion.button
                  key={cert.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  initial={staticMode ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  onClick={() => setActiveId(cert.id)}
                  className={`relative w-full min-h-[66px] p-3 sm:p-3.5 rounded-2xl text-left border transition-colors cursor-pointer ${
                    isActive
                      ? cert.accent === "sap"
                        ? "border-sky-400/55 text-[#F7F4ED]"
                        : cert.accent === "oracle"
                          ? "border-[#C74634]/65 text-[#F7F4ED]"
                          : "border-[#F97316]/55 text-[#F7F4ED]"
                      : "bg-[#0C0F14]/65 border-white/[0.08] text-[#9CA3AF] hover:border-white/20 hover:text-[#F7F4ED]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeCertTab"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className={`absolute inset-0 rounded-2xl ${
                        cert.accent === "sap"
                          ? "bg-gradient-to-r from-sky-500/16 via-[#F97316]/8 to-transparent border border-sky-400/45 shadow-[0_12px_30px_rgba(14,165,233,0.14)]"
                          : cert.accent === "oracle"
                            ? "bg-gradient-to-r from-[#C74634]/18 via-[#F97316]/8 to-transparent border border-[#C74634]/50 shadow-[0_12px_30px_rgba(199,70,52,0.14)]"
                            : "bg-gradient-to-r from-[#F97316]/14 via-[#F59E0B]/8 to-transparent border border-[#F97316]/45 shadow-[0_12px_30px_rgba(249,115,22,0.12)]"
                      }`}
                    />
                  )}

                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {cert.badgeImage ? (
                        <div
                          className={`relative w-11 h-11 rounded-xl border shrink-0 overflow-hidden flex items-center justify-center ${
                            isLightLogo
                              ? "bg-[#F8FAFC] border-white/30"
                              : "bg-[#06070A] border-white/10"
                          }`}
                        >
                          <Image
                            src={cert.badgeImage}
                            alt={cert.badgeAlt || cert.title}
                            fill
                            sizes="44px"
                            className={
                              isLightLogo
                                ? "object-contain p-1"
                                : "object-contain p-0.5"
                            }
                          />
                        </div>
                      ) : (
                        <div className="w-11 h-11 rounded-xl bg-[#F97316]/12 border border-[#F97316]/30 flex items-center justify-center text-[#F97316] shrink-0">
                          <Award className="w-5 h-5" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-semibold leading-snug line-clamp-1">
                          {cert.title}
                        </div>
                        <div className="text-[10.5px] sm:text-xs font-mono text-[#9CA3AF] mt-0.5 truncate">
                          {cert.issuer}
                          {cert.code ? ` · ${cert.code}` : ""}
                        </div>
                      </div>
                    </div>

                    <BadgeCheck
                      className={`w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-colors ${
                        isActive
                          ? cert.accent === "sap"
                            ? "text-sky-400"
                            : cert.accent === "oracle"
                              ? "text-[#E56956]"
                              : "text-[#F97316]"
                          : "text-white/20"
                      }`}
                    />
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Featured Credential Stage with Original 3D Flip Transition */}
          <motion.div
            onMouseMove={interactive ? handleMouseMove : undefined}
            onMouseLeave={interactive ? handleMouseLeave : undefined}
            style={
              interactive
                ? {
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                  }
                : undefined
            }
            className={`lg:col-span-7 group relative rounded-3xl glass-surface p-5 sm:p-7 lg:p-8 flex flex-col justify-between overflow-hidden transition-colors ${
              isSap
                ? "hover:border-sky-400/45"
                : isOracle
                  ? "hover:border-[#C74634]/55"
                  : "hover:border-[#F97316]/40"
            }`}
          >
            {interactive && (
              <motion.div
                aria-hidden="true"
                style={{ background: glareBg }}
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
            )}

            <div
              aria-hidden="true"
              className={`absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl pointer-events-none ${
                isSap
                  ? "bg-sky-500/16"
                  : isOracle
                    ? "bg-[#C74634]/16"
                    : "bg-[#F97316]/12"
              }`}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCert.id}
                initial={
                  staticMode
                    ? false
                    : { opacity: 0, rotateY: -14, rotateX: 5, scale: 0.96, y: 10 }
                }
                animate={{ opacity: 1, rotateY: 0, rotateX: 0, scale: 1, y: 0 }}
                exit={
                  staticMode
                    ? undefined
                    : { opacity: 0, rotateY: 14, rotateX: -4, scale: 0.96, y: -8 }
                }
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 flex-1 flex flex-col justify-between gap-5 preserve-3d"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5">
                    <div
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono ${
                        isSap
                          ? "bg-sky-500/12 border border-sky-400/35 text-sky-300"
                          : isOracle
                            ? "bg-[#C74634]/14 border border-[#C74634]/45 text-[#F29C8F]"
                            : "bg-[#F97316]/12 border border-[#F97316]/35 text-[#FBBF24]"
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>
                        {activeCert.featured
                          ? "Featured Certification"
                          : `Verified Credential #${activeCert.index}`}
                      </span>
                    </div>

                    <span className="font-mono text-xs text-[#9CA3AF]">
                      Issued by{" "}
                      <strong className="text-[#F7F4ED]">
                        {activeCert.issuer}
                      </strong>
                      {activeCert.code ? ` · ${activeCert.code}` : ""}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                    {activeCert.badgeImage && (
                      <div
                        className={`relative rounded-2xl border shrink-0 overflow-hidden flex items-center justify-center ${
                          isOracle
                            ? "w-44 h-20 sm:w-44 sm:h-24 bg-[#F8FAFC] border-white/30 shadow-[0_0_32px_rgba(199,70,52,0.2)]"
                            : isSmartInternz
                              ? "w-36 h-24 sm:w-40 sm:h-28 bg-[#F8FAFC] border-white/30 shadow-[0_0_28px_rgba(56,189,248,0.16)]"
                              : isSap
                                ? "w-24 h-24 sm:w-28 sm:h-28 bg-[#06070A]/90 border-sky-400/35 shadow-[0_0_36px_rgba(14,165,233,0.22)]"
                                : "w-24 h-24 sm:w-28 sm:h-28 bg-[#06070A]/90 border-[#F97316]/35 shadow-[0_0_30px_rgba(249,115,22,0.18)]"
                        }`}
                      >
                        <Image
                          src={activeCert.badgeImage}
                          alt={activeCert.badgeAlt || activeCert.title}
                          fill
                          sizes="176px"
                          className={
                            isOracle
                              ? "object-contain p-4"
                              : isSmartInternz
                                ? "object-contain p-2.5"
                                : "object-contain p-2"
                          }
                        />
                      </div>
                    )}

                    <div className="space-y-1.5 min-w-0">
                      <span
                        className={`font-mono text-xs uppercase tracking-wider ${
                          isSap
                            ? "text-sky-300"
                            : isOracle
                              ? "text-[#F29C8F]"
                              : "text-[#F59E0B]"
                        }`}
                      >
                        {activeCert.category}
                      </span>
                      <h3 className="font-[family-name:var(--font-editorial)] text-xl sm:text-2xl lg:text-[28px] font-bold leading-tight text-[#F7F4ED]">
                        {activeCert.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                        {activeCert.scope}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {activeCert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-full text-xs font-mono bg-[#06070A]/85 border border-white/10 text-[#D1D5DB]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.08]">
                  <a
                    href={activeCert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shimmer inline-flex items-center justify-center gap-2 h-10 px-5 rounded-full text-xs sm:text-[13px] font-semibold bg-gradient-to-r from-[#F97316] to-[#F59E0B] text-[#06070A] ring-1 ring-inset ring-white/25 shadow-[0_8px_22px_rgba(249,115,22,0.28)] active:scale-[0.97] transition-all"
                  >
                    <span>{activeCert.linkLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>

                  <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-[#9CA3AF]">
                    <Award className="w-4 h-4 text-[#F59E0B]" />
                    <span>Opens Official Verification Page</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
