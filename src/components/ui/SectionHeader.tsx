type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  theme?: "light" | "dark";
  headingId?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  accent,
  description,
  theme = "light",
  headingId,
}: SectionHeaderProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={`mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b pb-8 ${
        isDark ? "border-[var(--border-dark)]" : "border-[var(--border-light)]"
      }`}
    >
      <div>
        <p
          className={`font-mono-tech mb-3 ${
            isDark ? "text-[#8BB5FF]" : "text-[#245BCE]"
          }`}
        >
          {eyebrow}
        </p>
        <h2
          id={headingId}
          className={`type-section ${isDark ? "text-white" : "text-[#172033]"}`}
        >
          {title}{" "}
          {accent && (
            <span
              className={`font-editorial font-normal ${
                isDark ? "text-[#8BB5FF]" : "text-[#245BCE]"
              }`}
            >
              {accent}
            </span>
          )}
        </h2>
      </div>
      {description && (
        <p
          className={`max-w-md text-sm md:text-base ${
            isDark ? "text-[#DCE7F8]/75" : "text-[#718096]"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
