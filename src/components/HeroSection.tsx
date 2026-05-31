import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { TypewriterName } from "./ui/TypewriterName";

export function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  
  const subtitleText = "Inspired to Serve. Determined to Lead.";
  
  return (
    <section ref={ref} className="relative w-full bg-[#050505] pt-[80px] px-2 md:px-6 pb-6">
      <motion.div
        style={{ opacity, y }}
        className="relative mx-auto w-full max-w-[1400px] h-[85vh] min-h-[600px] overflow-hidden rounded-[30px] border border-[#1F2937] shadow-[0_0_50px_rgba(6,182,212,0.1)] bg-[#0A0A0A]"
      >
        {/* Background Image with Parallax */}
        <motion.div style={{ y: bgY }} className="absolute inset-0 h-[120%] w-full -top-[10%]">
          <img 
            src="/hero-images/AI DHRUV.png" 
            alt="Dhruv" 
            className="absolute inset-0 h-full w-full object-contain object-center"
          />
        </motion.div>

        {/* Gradient Overlays for Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/80 via-transparent to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-[#06B6D4]/5 z-10 pointer-events-none mix-blend-overlay" />

        {/* Main hero content (Text at the bottom left) */}
        <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 md:p-16">
          <div className="max-w-4xl">
            <div className="-ml-1 md:-ml-2 mb-2">
              <TypewriterName />
            </div>
            
            <motion.h2 
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.03, delayChildren: 0.6 }
                }
              }}
              className="font-display text-xl md:text-3xl font-medium tracking-wide text-[#E5E7EB] drop-shadow-md flex flex-wrap gap-x-2"
            >
              {subtitleText.split(" ").map((word, i) => {
                const isLead = word === "Lead.";
                return (
                  <span key={i} className="inline-flex overflow-hidden">
                    {word.split("").map((char, j) => (
                      <motion.span
                        key={j}
                        variants={{
                          hidden: { opacity: 0, y: 20 },
                          visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
                        }}
                        className={isLead ? "font-cursive font-normal text-[#06B6D4] text-4xl md:text-6xl leading-[0.5]" : ""}
                      >
                        {char}
                      </motion.span>
                    ))}
                  </span>
                );
              })}
            </motion.h2>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
