import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { PROJECTS, type ProjectCaseStudy } from "../../data/projects";

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeProject: ProjectCaseStudy | null =
    activeIndex !== null ? PROJECTS[activeIndex] : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (activeIndex !== null && e.key === "ArrowRight") {
        setActiveIndex((activeIndex + 1) % PROJECTS.length);
      }
      if (activeIndex !== null && e.key === "ArrowLeft") {
        setActiveIndex((activeIndex - 1 + PROJECTS.length) % PROJECTS.length);
      }
    };
    if (activeIndex !== null) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex]);

  return (
    <section
      id="projects"
      className="bg-[#080E1B] text-white py-24 md:py-32 border-t border-[var(--border-dark)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--border-dark)] pb-8">
          <div>
            <p className="font-mono-tech text-[#8BB5FF] mb-3">04 / Selected Projects</p>
            <h2 className="type-section text-white">
              Engineering &amp;{" "}
              <span className="font-editorial font-normal text-[#8BB5FF]">Case Studies</span>
            </h2>
          </div>
          <p className="max-w-md text-sm md:text-base text-[#DCE7F8]/75">
            Asymmetrical editorial showcase across operational systems, embedded hardware, VLSI, and
            RF engineering. Select any project to inspect its case study.
          </p>
        </div>

        {/* Asymmetrical Editorial Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
          {PROJECTS.map((project, idx) => {
            const isFeatured = idx === 0;
            const isOffset = idx > 0 && idx % 2 === 0;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className={`${isFeatured ? "md:col-span-2" : "col-span-1"} ${
                  isOffset ? "md:mt-12" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  data-cursor="project"
                  className="group w-full text-left focus:outline-none"
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-lg border border-[var(--border-dark)] bg-[#101C32] ${
                      isFeatured ? "h-[320px] md:h-[460px]" : "h-[280px] md:h-[360px]"
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080E1B]/90 via-[#080E1B]/25 to-transparent" />
                    <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                      <span className="rounded-full bg-[#080E1B]/80 border border-white/15 px-3 py-1 font-mono-tech text-[10px] text-[#8BB5FF]">
                        {project.num} · {project.period}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#080E1B] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-[var(--border-dark)] pb-3">
                    <div>
                      <span className="font-mono-tech text-[10px] text-[#8BB5FF]">
                        {project.category} · {project.status}
                      </span>
                      <h3 className="type-project text-white mt-1 group-hover:text-[#8BB5FF] transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[#DCE7F8]/70 line-clamp-2 max-w-xl">
                        {project.valueSummary}
                      </p>
                    </div>
                    <span className="font-mono-tech text-[11px] text-[#DCE7F8]/80 shrink-0">
                      View Case Study →
                    </span>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Reusable Case Study Modal */}
      <AnimatePresence>
        {activeProject && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] overflow-y-auto bg-[#080E1B] text-white"
          >
            <div className="sticky top-0 z-20 flex h-18 items-center justify-between border-b border-[var(--border-dark)] bg-[#080E1B]/95 px-6 md:px-10 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="font-mono-tech inline-flex items-center gap-2 text-[#DCE7F8] hover:text-[#467FFF]"
              >
                <X className="h-4 w-4" />
                Close Case Study
              </button>
              <span className="font-mono-tech text-[#8BB5FF]">
                {activeProject.num} / 0{PROJECTS.length} — {activeProject.period}
              </span>
            </div>

            <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-12 md:py-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6">
                  <span className="font-mono-tech text-[#467FFF]">{activeProject.category}</span>
                  <h2 id="case-study-title" className="type-section text-white mt-3">
                    {activeProject.title}
                  </h2>
                  <p className="mt-4 text-lg text-[#DCE7F8]/85 leading-relaxed">
                    {activeProject.objective}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#DCE7F8]/15 bg-[#101C32] px-3 py-1 font-mono-tech text-[10px] text-[#DCE7F8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-6 overflow-hidden rounded-lg border border-[var(--border-dark)] bg-[#101C32]">
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className="w-full max-h-[400px] object-cover"
                  />
                </div>
              </div>

              <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-[var(--border-dark)] pt-10">
                <div>
                  <h3 className="font-mono-tech text-[#8BB5FF] mb-3">Problem Statement</h3>
                  <p className="text-sm md:text-base leading-relaxed text-[#DCE7F8]/85">
                    {activeProject.problem}
                  </p>

                  <h3 className="font-mono-tech text-[#8BB5FF] mt-8 mb-3">Personal Role</h3>
                  <p className="text-sm md:text-base font-semibold text-white">
                    {activeProject.role}
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-[#DCE7F8]/80">
                    {activeProject.responsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#467FFF]" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono-tech text-[#8BB5FF] mb-3">Planning &amp; Execution</h3>
                  <p className="text-sm md:text-base leading-relaxed text-[#DCE7F8]/85">
                    {activeProject.execution}
                  </p>

                  <h3 className="font-mono-tech text-[#8BB5FF] mt-8 mb-3">Stakeholders</h3>
                  <p className="text-sm text-[#DCE7F8]/80">{activeProject.stakeholders}</p>

                  <h3 className="font-mono-tech text-[#8BB5FF] mt-8 mb-3">Outcomes</h3>
                  <ul className="space-y-2 text-sm text-[#DCE7F8]/90">
                    {activeProject.results.map((res, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8BB5FF]" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-16 border-t border-[var(--border-dark)] pt-8 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + PROJECTS.length) % PROJECTS.length)
                  }
                  className="inline-flex items-center gap-2 font-mono-tech text-[#8BB5FF] hover:text-white transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Prev: {PROJECTS[(activeIndex - 1 + PROJECTS.length) % PROJECTS.length].title}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % PROJECTS.length)}
                  className="inline-flex items-center gap-3 text-xl md:text-2xl font-bold text-white hover:text-[#467FFF] transition-colors"
                >
                  <span>Next: {PROJECTS[(activeIndex + 1) % PROJECTS.length].title}</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
