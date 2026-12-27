import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { PROFILE } from "../../data/profile";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const sections = NAV_ITEMS.map((item) => document.getElementById(item.id));
      const scrollPos = window.scrollY + 180;
      let current = "";
      for (const sec of sections) {
        if (sec && sec.offsetTop <= scrollPos) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3"
          : "py-0"
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? "max-w-[1280px] mx-4 md:mx-auto rounded-full border border-[var(--border-dark)] bg-[#080E1B]/90 backdrop-blur-xl px-6 h-14 shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
            : "max-w-[1440px] px-6 md:px-10 h-18 bg-transparent"
        }`}
      >
        <a
          href="#top"
          className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-white hover:opacity-85 transition-opacity"
        >
          <span>
            {PROFILE.monogram.replace(".", "")}
            <span className="text-[#467FFF]">.</span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={activeId === item.id ? "true" : undefined}
              className={`nav-underline text-[14px] font-medium transition-colors py-1 ${
                activeId === item.id ? "text-white" : "text-[#8BB5FF]/80 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#achievements"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#467FFF]/45 bg-[#101C32]/80 px-4 py-1.5 text-[13px] font-medium text-[#DCE7F8] transition-colors hover:border-[#467FFF] hover:bg-[#245BCE] hover:text-white"
          >
            Credentials
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden items-center justify-center rounded-full border border-white/15 bg-[#101C32] p-2 text-white"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Overlay Menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-40 bg-[#080E1B]/98 backdrop-blur-xl px-6 py-10 flex flex-col justify-between">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline gap-4 border-b border-white/10 pb-3 text-2xl font-semibold text-white hover:text-[#467FFF]"
              >
                <span className="font-mono-tech text-[#467FFF]">0{idx + 1}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="border-t border-white/10 pt-6 text-sm text-[#8BB5FF]">
            {PROFILE.email} · {PROFILE.location}
          </div>
        </div>
      )}
    </header>
  );
}
