import { CAPABILITY_GROUPS } from "../../data/skills";
import { SectionHeader } from "../ui/SectionHeader";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="bg-[#F5F7FA] text-[#172033] py-24 md:py-32 border-t border-[var(--border-light)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <SectionHeader
          eyebrow="06 / Skills & Capabilities"
          title="Capability"
          accent="Framework"
          description="Six core capability pillars spanning leadership, management, strategy, communication, digital tools, and institutional administration."
          theme="light"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITY_GROUPS.map((group) => (
            <div
              key={group.category}
              className="rounded-lg border border-[var(--border-light)] bg-white p-7 flex flex-col justify-between transition-colors hover:border-[#245BCE]/40"
            >
              <div>
                <h3 className="font-mono-tech text-[#245BCE] mb-2">{group.category}</h3>
                <p className="text-sm text-[#718096] leading-relaxed mb-6">{group.description}</p>
              </div>
              <ul className="space-y-2 border-t border-[var(--border-light)] pt-4">
                {group.items.map((item) => (
                  <li key={item} className="text-sm font-medium text-[#172033] flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#245BCE]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
