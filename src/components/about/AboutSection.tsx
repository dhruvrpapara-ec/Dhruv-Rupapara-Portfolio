import { motion } from "framer-motion";
import { PROFILE } from "../../data/profile";
import { SectionHeader } from "../ui/SectionHeader";

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[#F5F7FA] text-[#172033] py-24 md:py-32 border-t border-[var(--border-light)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <SectionHeader
          eyebrow="01 / About"
          title="People, Purpose and the Possibility of"
          accent="Building Something Better."
          theme="light"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Biography & Three Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="space-y-6 text-base md:text-lg leading-[1.75] text-[#172033]/85 max-w-2xl">
              <p className="font-medium text-[#172033]">{PROFILE.about.lead}</p>
              <p className="text-[#718096]">{PROFILE.about.body}</p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[var(--border-light)] pt-8">
              {PROFILE.interests.map((item) => (
                <div key={item.title}>
                  <h3 className="text-sm font-bold text-[#172033]">{item.title}</h3>
                  <p className="mt-1.5 text-xs md:text-sm leading-relaxed text-[#718096]">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Second Authentic Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-xl border border-[var(--border-light)] bg-[#080E1B]">
              <img
                src="/hero-images/IMGS/IMGPORT (1).png"
                alt="Dhruv D. Rupapara — Institutional Leadership"
                loading="lazy"
                decoding="async"
                className="block w-full h-auto"
              />
              <div className="flex items-center justify-between border-t border-white/10 px-5 py-3.5 font-mono-tech text-[11px] text-[#DCE7F8]">
                <span>{PROFILE.shortName}</span>
                <span className="text-[#8BB5FF]">Leadership &amp; Strategy</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
