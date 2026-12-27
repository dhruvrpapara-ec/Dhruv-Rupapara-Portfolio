import { Suspense, lazy, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "../../data/profile";

const HeroSculpture = lazy(() =>
  import("../../three/HeroSculpture").then((m) => ({ default: m.HeroSculpture }))
);

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !sectionRef.current || !portraitWrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(portraitWrapRef.current, {
        y: 28,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative min-h-screen bg-[#080E1B] text-white pt-24 pb-10 md:pt-28 md:pb-14 flex flex-col justify-between overflow-hidden"
    >
      {/* Atmospheric Navy & Cobalt Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[8%] h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(36,91,206,0.28)_0%,rgba(16,28,50,0.12)_45%,rgba(8,14,27,0)_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#080E1B] to-transparent z-20"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 md:px-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT: Professional Identity, Headline & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 xl:col-span-7"
          >
            <p className="font-mono-tech text-[#8BB5FF] mb-6">
              {PROFILE.name} · {PROFILE.tagline}
            </p>

            <h1 className="type-hero text-white">
              <span className="block">Building Ideas.</span>
              <span className="block">Leading People.</span>
              <span className="block font-editorial font-normal text-[#8BB5FF]">
                Creating Impact.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base md:text-lg leading-relaxed text-[#DCE7F8]/85">
              {PROFILE.heroSupporting}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#245BCE] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#467FFF]"
              >
                Explore Portfolio
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCE7F8]/25 bg-[#101C32]/70 px-7 py-3.5 text-sm font-semibold text-[#DCE7F8] transition-colors hover:border-[#8BB5FF] hover:text-white"
              >
                Contact
              </a>
            </div>
          </motion.div>

          {/* RIGHT: Photo-First Portrait Composition + 3D Architectural Sculpture Behind */}
          <div className="lg:col-span-6 xl:col-span-5 relative flex items-center justify-center min-h-[420px] sm:min-h-[520px] lg:min-h-[600px]">
            {/* Layer 1 (Back): Custom 3D Architectural Sculpture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 sm:-inset-10 z-0 opacity-90"
            >
              <Suspense fallback={null}>
                <HeroSculpture />
              </Suspense>
            </div>

            {/* Layer 2 (Foreground): Prominent Actual Photograph of Dhruv */}
            <motion.div
              ref={portraitWrapRef}
              initial={{ opacity: 0, clipPath: "inset(12% 0% 0% 0%)", y: 18 }}
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
              transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-[380px] sm:max-w-[430px] lg:max-w-[470px]"
            >
              {/* Soft Cobalt Rim Glow Behind Subject */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-[radial-gradient(circle,rgba(70,127,255,0.28)_0%,rgba(8,14,27,0)_72%)] blur-2xl"
              />

              <div className="relative overflow-hidden rounded-2xl border border-[#DCE7F8]/15 bg-gradient-to-b from-[#101C32]/50 via-[#080E1B]/40 to-[#080E1B]/90 backdrop-blur-[2px] shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
                <img
                  src={PROFILE.portrait}
                  alt="Dhruv D. Rupapara"
                  loading="eager"
                  fetchPriority="high"
                  className="block w-full h-auto"
                />

                {/* Subtle Editorial Caption Bar Below Subject */}
                <div className="flex items-center justify-between border-t border-white/10 bg-[#080E1B]/85 px-5 py-3 backdrop-blur-md">
                  <span className="font-mono-tech text-[11px] text-white">
                    {PROFILE.shortName}
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#8BB5FF]">
                    B.Tech ECE · CHARUSAT
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Metadata & Scroll Indicator */}
      <div className="relative z-30 mx-auto w-full max-w-[1440px] px-6 md:px-10 pt-6 border-t border-[var(--border-dark)] flex flex-wrap items-center justify-between gap-4">
        <span className="font-mono-tech text-[#8BB5FF]/80">{PROFILE.location}</span>
        <a
          href="#about"
          className="inline-flex items-center gap-2 font-mono-tech text-[#DCE7F8] hover:text-[#467FFF] transition-colors"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
