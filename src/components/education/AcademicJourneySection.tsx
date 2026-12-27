import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EDUCATION_LIST } from "../../data/experience";
import { SectionHeader } from "../ui/SectionHeader";

export function AcademicJourneySection() {
  return (
    <section
      id="education"
      aria-labelledby="academic-journey-heading"
      className="bg-[#F5F7FA] text-[#172033] py-24 md:py-32 border-t border-[var(--border-light)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <SectionHeader
          eyebrow="03 / Academic Foundation"
          title="Academic"
          accent="Journey."
          description="A foundation built through learning, exploration and continuous growth."
          theme="light"
          headingId="academic-journey-heading"
        />

        {/* Three-Column Editorial Timeline (Desktop/Tablet) & Vertical Timeline (Mobile) */}
        <div className="border-t border-[var(--border-light)]">
          {EDUCATION_LIST.map((edu, idx) => (
            <motion.article
              key={edu.years + edu.degree}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.35,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative border-b border-[var(--border-light)] transition-colors duration-200 hover:bg-white"
            >
              {/* Mobile Vertical Timeline Accent Line */}
              <div
                aria-hidden="true"
                className="md:hidden absolute left-0 top-7 bottom-7 w-[2px] bg-[var(--border-light)] group-hover:bg-[#245BCE] transition-colors duration-200"
              />

              <div className="py-8 md:py-10 pl-5 md:pl-0 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline">
                {/* Left Column: Fixed-Width Duration */}
                <div className="md:col-span-3">
                  <span className="font-mono-tech text-[#245BCE] group-hover:text-[#172033] transition-colors duration-200">
                    {edu.years}
                  </span>
                </div>

                {/* Middle Column: Qualification & Descriptor */}
                <div className="md:col-span-5 transition-transform duration-200 ease-out group-hover:translate-x-1">
                  <span className="block font-mono-tech text-[10px] text-[#718096] mb-1.5">
                    {edu.descriptor}
                  </span>
                  <h3 className="text-lg md:text-2xl font-semibold leading-snug text-[#172033]">
                    {edu.degree}
                  </h3>
                </div>

                {/* Right Column: Institution, City/State & Subtle Arrow */}
                <div className="md:col-span-4 flex items-baseline justify-between gap-4 md:text-right">
                  <div className="md:ml-auto">
                    <p className="text-sm md:text-base font-medium text-[#172033]">
                      {edu.school}
                    </p>
                    <p className="font-mono-tech text-[10px] text-[#718096] mt-1">
                      {edu.loc}
                    </p>
                  </div>
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden md:inline-block h-4 w-4 shrink-0 text-[#718096] opacity-0 -translate-x-1.5 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#245BCE]"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
