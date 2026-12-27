import { useState } from "react";
import clsx from "clsx";

const IMAGES = Array.from({ length: 11 }).map(
  (_, i) => `/hero-images/IMGS/IMGPORT (${i + 1}).png`
);

export function ImageMarquee() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const duplicatedImages = [...IMAGES, ...IMAGES];

  return (
    <section className="relative w-full bg-[#080E1B] py-12 px-4 md:px-8 border-t border-[var(--border-dark)]">
      <div className="relative mx-auto w-full max-w-[1440px] rounded-2xl overflow-hidden border border-[var(--border-dark)] bg-[#101C32]/60 py-12">
        {/* Fade edges for seamless loop entry/exit */}
        <div className="absolute inset-y-0 left-0 w-20 md:w-40 bg-gradient-to-r from-[#080E1B] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-20 md:w-40 bg-gradient-to-l from-[#080E1B] to-transparent z-10 pointer-events-none" />

        <div
          className="flex w-fit items-center animate-marquee will-change-transform"
          style={{
            animationPlayState: hoveredIndex !== null ? "paused" : "running",
          }}
        >
          {duplicatedImages.map((src, i) => {
            const realIdx = i % IMAGES.length;
            const isHovered = hoveredIndex !== null && realIdx === hoveredIndex;

            return (
              <div
                key={i}
                onMouseEnter={() => setHoveredIndex(realIdx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={clsx(
                  "relative mx-3.5 h-[240px] w-[180px] md:h-[360px] md:w-[260px] shrink-0 overflow-hidden rounded-xl border transition-[transform,opacity,border-color] duration-300 ease-out will-change-transform",
                  isHovered
                    ? "border-[#467FFF] shadow-[0_0_28px_rgba(70,127,255,0.35)] scale-[1.03] z-20 opacity-100"
                    : "border-white/10 opacity-65 hover:opacity-100 z-10"
                )}
              >
                <img
                  src={src}
                  alt={`Campus & leadership gallery ${realIdx + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
