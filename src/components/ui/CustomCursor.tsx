import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<"default" | "interactive" | "project">("default");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { stiffness: 360, damping: 28, mass: 0.4 });
  const smoothY = useSpring(y, { stiffness: 360, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
      document.documentElement.classList.add("dr-custom-cursor");

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-cursor="project"]')) {
        setMode("project");
      } else if (target?.closest("a, button, [role='button']")) {
        setMode("interactive");
      } else {
        setMode("default");
      }
    };

    const onLeave = () => {
      setVisible(false);
      document.documentElement.classList.remove("dr-custom-cursor");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      document.documentElement.classList.remove("dr-custom-cursor");
    };
  }, [x, y, visible]);

  if (
    typeof window !== "undefined" &&
    (window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  ) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="fixed left-0 top-0 z-[190] hidden md:grid place-items-center pointer-events-none rounded-full mix-blend-difference transition-[width,height,background-color] duration-200"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
        opacity: visible ? 1 : 0,
        width: mode === "project" ? 76 : mode === "interactive" ? 32 : 10,
        height: mode === "project" ? 76 : mode === "interactive" ? 32 : 10,
        backgroundColor: mode === "default" ? "#FFFFFF" : "rgba(255,255,255,0.14)",
        border: mode === "default" ? "none" : "1px solid rgba(255,255,255,0.8)",
      }}
    >
      {mode === "project" && (
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white">
          View
        </span>
      )}
    </motion.div>
  );
}
