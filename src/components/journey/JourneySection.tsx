import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  JOURNEY_MILESTONES,
  LEADERSHIP_PILLARS,
} from "../../data/experience";

export function JourneySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const dossierRef = useRef<HTMLDivElement>(null);
  const current = JOURNEY_MILESTONES[activeIdx];
  const progressPercent = ((activeIdx + 1) / JOURNEY_MILESTONES.length) * 100;

  function selectMilestone(idx: number) {
    setActiveIdx(idx);
    if (typeof window !== "undefined" && window.innerWidth < 1024) {
      dossierRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  return (
    <section
      id="journey"
      className="bg-[#FFFFFF] text-[#172033] py-24 md:py-32 border-t border-[var(--border-light)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Unified Section Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--border-light)] pb-8">
          <div>
            <p className="font-mono-tech text-[#245BCE] mb-3">
              02 / Journey &amp; Leadership
            </p>
            <h2 className="type-section text-[#172033]">
              Milestones &amp;{" "}
              <span className="font-editorial font-normal text-[#245BCE]">
                Organisational Stewardship
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm md:text-base text-[#718096]">
            A unified chronological record of institutional governance, technical community
            building, event leadership, and academic progression.
          </p>
        </div>

        {/* Part 1: 4 Leadership Pillars Strip */}
        <div id="experience" className="mb-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {LEADERSHIP_PILLARS.map((item) => (
            <article
              key={item.code}
              className="rounded-lg border border-[var(--border-light)] bg-[#F5F7FA] p-6 transition-colors hover:border-[#245BCE]/40"
            >
              <span className="font-mono-tech text-[10px] text-[#245BCE] block mb-2.5">
                {item.code} · {item.category}
              </span>
              <h3 className="text-base md:text-lg font-bold text-[#172033] mb-2 leading-snug">
                {item.role}
              </h3>
              <p className="text-xs md:text-sm leading-relaxed text-[#718096]">
                {item.summary}
              </p>
            </article>
          ))}
        </div>

        {/* Part 2: Interactive Chronological Stepper + Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Vertical Chronological Stepper */}
          <div className="lg:col-span-5 relative pl-6">
            <div className="absolute left-2 top-3 bottom-3 w-px bg-[#DCE7F8]" />
            <motion.div
              animate={{ height: `${progressPercent}%` }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-2 top-3 w-[2px] bg-[#245BCE] origin-top"
            />

            <div className="space-y-3">
              {JOURNEY_MILESTONES.map((m, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={m.year + m.designation}
                    type="button"
                    onClick={() => selectMilestone(idx)}
                    className={`relative w-full text-left rounded-lg border p-5 transition-colors duration-200 ${
                      isActive
                        ? "border-[#245BCE] bg-[#080E1B] text-white shadow-[0_14px_34px_rgba(8,14,27,0.14)]"
                        : "border-[var(--border-light)] bg-[#F5F7FA] text-[#172033] hover:border-[#245BCE]/45 hover:bg-white"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[21px] top-7 h-3 w-3 rounded-full border-2 transition-colors ${
                        isActive
                          ? "border-[#245BCE] bg-[#245BCE]"
                          : "border-[#245BCE] bg-white"
                      }`}
                    />

                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`font-mono-tech text-[10px] ${
                          isActive ? "text-[#8BB5FF]" : "text-[#245BCE]"
                        }`}
                      >
                        {String(idx + 1).padStart(2, "0")} · {m.year}
                      </span>
                      <span
                        className={`font-mono-tech text-[9px] ${
                          isActive ? "text-[#DCE7F8]/70" : "text-[#718096]"
                        }`}
                      >
                        {m.organisation}
                      </span>
                    </div>

                    <h3 className="text-base md:text-lg font-bold leading-snug">
                      {m.designation}
                    </h3>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Milestone Architectural Dossier */}
          <div ref={dossierRef} className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="relative overflow-hidden rounded-lg border border-[var(--border-light)] bg-[#080E1B] text-white p-8 md:p-12 min-h-[420px] flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-6 right-6 text-[120px] md:text-[160px] font-bold leading-none text-white/[0.04]"
              >
                {String(activeIdx + 1).padStart(2, "0")}
              </div>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeIdx}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 will-change-transform"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-dark)] pb-5 mb-7">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#467FFF]/40 bg-[#101C32] px-3.5 py-1 font-mono-tech text-[10px] text-[#8BB5FF]">
                      {current.roleType} · {String(activeIdx + 1).padStart(2, "0")} / 0
                      {JOURNEY_MILESTONES.length}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[#DCE7F8]/80">
                      {current.year}
                    </span>
                  </div>

                  <p className="font-mono-tech text-[#467FFF] mb-2">{current.organisation}</p>
                  <h3 className="text-2xl md:text-4xl font-bold text-white leading-tight mb-8">
                    {current.designation}
                  </h3>

                  <div className="space-y-4">
                    <p className="font-mono-tech text-[10px] text-[#8BB5FF]/80">
                      Key Responsibilities &amp; Contributions
                    </p>
                    <ul className="space-y-3.5 text-base md:text-lg text-[#DCE7F8]/90">
                      {current.responsibilities.map((r, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-3.5 leading-relaxed">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#467FFF]" />
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="relative z-10 mt-10 pt-6 border-t border-[var(--border-dark)] flex items-center justify-between">
                <span className="font-mono-tech text-[10px] text-[#DCE7F8]/60">
                  Chronological Record
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIdx(
                        (activeIdx - 1 + JOURNEY_MILESTONES.length) %
                          JOURNEY_MILESTONES.length
                      )
                    }
                    aria-label="Previous milestone"
                    className="rounded-full border border-white/20 p-2.5 text-white hover:border-[#467FFF] hover:text-[#8BB5FF] transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIdx((activeIdx + 1) % JOURNEY_MILESTONES.length)
                    }
                    aria-label="Next milestone"
                    className="inline-flex items-center gap-2 rounded-full bg-[#245BCE] px-4 py-2 font-mono-tech text-[10px] text-white hover:bg-[#467FFF] transition-colors"
                  >
                    <span>Next</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
