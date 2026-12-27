import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Calendar,
  FileText,
  Users,
  X,
} from "lucide-react";
import {
  CERTIFICATES_SEQUENCE,
  INSTITUTIONAL_AFFILIATIONS,
  SESSIONS_CONDUCTED,
  type CertificateCategory,
  type CertificateRecord,
} from "../../data/achievements";

const FILTER_TABS: Array<"All" | CertificateCategory> = [
  "All",
  "Awards & Flagship",
  "NSS & Institutional",
  "IEEE & Technical",
  "Professional Certs",
];

export function AchievementsSection() {
  const [filter, setFilter] = useState<"All" | CertificateCategory>("All");
  const [activeSeq, setActiveSeq] = useState<string>("01");
  const [viewerCert, setViewerCert] = useState<CertificateRecord | null>(null);

  const filteredCerts =
    filter === "All"
      ? CERTIFICATES_SEQUENCE
      : CERTIFICATES_SEQUENCE.filter((c) => c.category === filter);

  const currentIdx = CERTIFICATES_SEQUENCE.findIndex((c) => c.seq === activeSeq);
  const current = CERTIFICATES_SEQUENCE[currentIdx >= 0 ? currentIdx : 0];
  const prevCert =
    CERTIFICATES_SEQUENCE[
      (currentIdx - 1 + CERTIFICATES_SEQUENCE.length) % CERTIFICATES_SEQUENCE.length
    ];
  const nextCert =
    CERTIFICATES_SEQUENCE[(currentIdx + 1) % CERTIFICATES_SEQUENCE.length];

  useEffect(() => {
    if (!viewerCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setViewerCert(null);
      if (e.key === "ArrowRight") {
        const idx = CERTIFICATES_SEQUENCE.findIndex((c) => c.seq === viewerCert.seq);
        const next = CERTIFICATES_SEQUENCE[(idx + 1) % CERTIFICATES_SEQUENCE.length];
        setActiveSeq(next.seq);
        setViewerCert(next);
      }
      if (e.key === "ArrowLeft") {
        const idx = CERTIFICATES_SEQUENCE.findIndex((c) => c.seq === viewerCert.seq);
        const prev =
          CERTIFICATES_SEQUENCE[
            (idx - 1 + CERTIFICATES_SEQUENCE.length) % CERTIFICATES_SEQUENCE.length
          ];
        setActiveSeq(prev.seq);
        setViewerCert(prev);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [viewerCert]);

  return (
    <section
      id="achievements"
      className="bg-[#FFFFFF] text-[#172033] py-24 md:py-32 border-t border-[var(--border-light)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Section Header */}
        <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[var(--border-light)] pb-8">
          <div>
            <p className="font-mono-tech text-[#245BCE] mb-3">
              05 / Verified Certificates &amp; Honours (01 — 35)
            </p>
            <h2 className="type-section text-[#172033]">
              Recognition{" "}
              <span className="font-editorial font-normal text-[#245BCE]">
                &amp; Credentials
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm md:text-base text-[#718096]">
            All {CERTIFICATES_SEQUENCE.length} certificates sorted by prestige and chronology.
            Select any entry to inspect the official document.
          </p>
        </div>

        {/* Active Spotlight Stage */}
        <div className="mb-12 rounded-lg border border-[var(--border-light)] bg-[#080E1B] text-white overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-8 md:p-12 flex flex-col justify-between min-h-[340px]">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#467FFF]/40 bg-[#101C32] px-3.5 py-1 font-mono-tech text-[10px] text-[#8BB5FF]">
                    <Award className="h-3.5 w-3.5" />
                    Certificate {current.seq} / {CERTIFICATES_SEQUENCE.length}
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#DCE7F8]/75">
                    {current.category} · {current.date}
                  </span>
                </div>

                <h3 className="text-2xl md:text-4xl font-bold text-white leading-tight mb-4">
                  {current.title}
                </h3>

                <p className="text-base md:text-lg leading-relaxed text-[#DCE7F8]/85 max-w-xl">
                  {current.desc}
                </p>

                {current.presenter && (
                  <p className="mt-4 text-sm font-medium text-[#8BB5FF]">{current.presenter}</p>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-[var(--border-dark)] flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono-tech text-[10px] text-[#DCE7F8]/70">
                  Issued by {current.issuer}
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setViewerCert(current)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#245BCE] px-4 py-1.5 font-mono-tech text-[10px] text-white hover:bg-[#467FFF] transition-colors mr-2"
                  >
                    {current.fileType === "pdf" ? "Open PDF" : "View Certificate"}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSeq(prevCert.seq)}
                    aria-label="Previous certificate"
                    className="rounded-full border border-white/20 p-2 text-white hover:border-[#467FFF] hover:text-[#8BB5FF] transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSeq(nextCert.seq)}
                    aria-label="Next certificate"
                    className="rounded-full border border-white/20 p-2 text-white hover:border-[#467FFF] hover:text-[#8BB5FF] transition-colors"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Visual: Ceremony Photo or Certificate Document Preview */}
            <div className="lg:col-span-5 bg-gradient-to-t from-[#080E1B] via-[#101C32] to-[#17243A] flex items-center justify-center p-6 border-t lg:border-t-0 lg:border-l border-[var(--border-dark)]">
              {current.ceremonyPhoto ? (
                <img
                  src={current.ceremonyPhoto}
                  alt={current.title}
                  className="w-full max-w-sm h-auto object-contain"
                />
              ) : current.fileType === "image" ? (
                <button
                  type="button"
                  onClick={() => setViewerCert(current)}
                  className="group relative overflow-hidden rounded-md border border-white/15 bg-[#080E1B]"
                >
                  <img
                    src={current.file}
                    alt={current.title}
                    className="max-h-[290px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setViewerCert(current)}
                  className="flex flex-col items-center justify-center gap-3 rounded-lg border border-white/15 bg-[#080E1B]/80 px-10 py-12 text-center hover:border-[#467FFF] transition-colors"
                >
                  <FileText className="h-10 w-10 text-[#8BB5FF]" />
                  <span className="font-mono-tech text-[#DCE7F8]">Official PDF Document</span>
                  <span className="text-xs text-[#8BB5FF]">Click to view certificate ↗</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Certificate categories">
            {FILTER_TABS.map((tab) => {
              const active = filter === tab;
              const count =
                tab === "All"
                  ? CERTIFICATES_SEQUENCE.length
                  : CERTIFICATES_SEQUENCE.filter((c) => c.category === tab).length;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab)}
                  className={`rounded-full px-4 py-2 font-mono-tech text-[10px] transition-colors ${
                    active
                      ? "bg-[#172033] text-white"
                      : "border border-[var(--border-light)] bg-[#F5F7FA] text-[#718096] hover:border-[#245BCE] hover:text-[#172033]"
                  }`}
                >
                  {tab} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Ordered Sequential Certificate Grid (01 -> 35) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCerts.map((cert) => {
            const isActive = cert.seq === activeSeq;
            return (
              <motion.button
                key={cert.seq}
                type="button"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                data-cursor="project"
                onClick={() => {
                  setActiveSeq(cert.seq);
                  setViewerCert(cert);
                }}
                className={`group text-left rounded-lg border p-5 transition-colors flex flex-col justify-between ${
                  isActive
                    ? "border-[#245BCE] bg-[#DCE7F8]/45"
                    : cert.weightage
                    ? "border-[#245BCE]/30 bg-[#F5F7FA] hover:border-[#245BCE]"
                    : "border-[var(--border-light)] bg-[#F5F7FA] hover:border-[#245BCE]/50"
                }`}
              >
                <div className="w-full">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-mono-tech text-[10px] text-[#245BCE]">
                      {cert.seq} · {cert.date}
                    </span>
                    {cert.weightage ? (
                      <span className="rounded-full bg-[#245BCE] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-white">
                        {cert.weightage}
                      </span>
                    ) : (
                      <span className="font-mono-tech text-[9px] text-[#718096]">
                        {cert.issuer}
                      </span>
                    )}
                  </div>
                  <div className="font-semibold text-sm md:text-base text-[#172033] leading-snug group-hover:text-[#245BCE] transition-colors">
                    {cert.title}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[var(--border-light)] flex items-center justify-between w-full">
                  <span className="font-mono-tech text-[9px] text-[#718096]">
                    {cert.issuer} · {cert.fileType === "pdf" ? "PDF" : "Image"}
                  </span>
                  <span className="font-mono-tech text-[10px] text-[#245BCE] inline-flex items-center gap-1">
                    Open 3D View <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Sessions Conducted & Affiliations */}
        <div className="mt-16 pt-12 border-t border-[var(--border-light)] grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <h3 className="font-mono-tech text-[#245BCE] mb-5">Sessions Conducted</h3>
            <div className="grid sm:grid-cols-2 gap-5">
              {SESSIONS_CONDUCTED.map((s) => (
                <div
                  key={s.title}
                  className="rounded-lg border border-[var(--border-light)] bg-[#F5F7FA] p-6"
                >
                  <Users className="h-5 w-5 text-[#245BCE] mb-3" />
                  <h4 className="font-bold text-lg text-[#172033] mb-2">{s.title}</h4>
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] text-[#718096]">
                    <Calendar className="h-3.5 w-3.5 text-[#245BCE]" />
                    <span>
                      {s.audience} • {s.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-mono-tech text-[#245BCE] mb-5">Publications &amp; Affiliations</h3>
            <div className="space-y-3">
              {INSTITUTIONAL_AFFILIATIONS.map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-[var(--border-light)] bg-[#F5F7FA] p-4 text-sm font-medium text-[#172033]"
                >
                  {item}
                </div>
              ))}
              <a
                href="https://dhruvrupapara-magazin-nss-charusat.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#245BCE] hover:underline pt-1"
              >
                Read NSS Chronicle Magazine <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 3D Auto-Popup Document / PDF Viewer Modal */}
      <AnimatePresence>
        {viewerCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={viewerCert.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setViewerCert(null)}
            style={{ perspective: 1200 }}
            className="fixed inset-0 z-[110] flex flex-col justify-between bg-[#080E1B]/95 p-4 md:p-8 text-white backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, rotateX: 8, y: 18 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, rotateX: -6, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex h-full w-full max-w-5xl flex-col justify-between will-change-transform"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="font-mono-tech text-[#8BB5FF]">
                    {viewerCert.seq} · {viewerCert.issuer} · {viewerCert.date}
                  </span>
                  <h4 className="text-lg md:text-xl font-bold text-white mt-0.5">
                    {viewerCert.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setViewerCert(null)}
                  className="font-mono-tech inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-white hover:border-[#467FFF]"
                >
                  <X className="h-4 w-4" /> Close
                </button>
              </div>

              <div className="my-auto flex flex-1 items-center justify-center py-4 overflow-hidden">
                {viewerCert.fileType === "image" ? (
                  <motion.img
                    key={viewerCert.seq}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.22 }}
                    src={viewerCert.file}
                    alt={viewerCert.title}
                    className="max-h-[72vh] w-auto rounded-md border border-white/15 object-contain shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
                  />
                ) : (
                  <div className="flex h-[72vh] w-full flex-col gap-3">
                    <iframe
                      key={viewerCert.seq}
                      src={viewerCert.file}
                      title={viewerCert.title}
                      className="h-full w-full flex-1 rounded-md border border-white/15 bg-white"
                    />
                    <div className="flex items-center justify-between text-xs text-[#DCE7F8]/80">
                      <span>Having trouble viewing on mobile?</span>
                      <a
                        href={viewerCert.file}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono-tech text-[#8BB5FF] hover:text-white underline"
                      >
                        Open / Download PDF <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-mono-tech text-[10px] text-[#DCE7F8]/70">
                  {viewerCert.category}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = CERTIFICATES_SEQUENCE.findIndex(
                        (c) => c.seq === viewerCert.seq
                      );
                      const prev =
                        CERTIFICATES_SEQUENCE[
                          (idx - 1 + CERTIFICATES_SEQUENCE.length) %
                            CERTIFICATES_SEQUENCE.length
                        ];
                      setActiveSeq(prev.seq);
                      setViewerCert(prev);
                    }}
                    className="font-mono-tech inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-white hover:border-[#467FFF]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" /> Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = CERTIFICATES_SEQUENCE.findIndex(
                        (c) => c.seq === viewerCert.seq
                      );
                      const next =
                        CERTIFICATES_SEQUENCE[
                          (idx + 1) % CERTIFICATES_SEQUENCE.length
                        ];
                      setActiveSeq(next.seq);
                      setViewerCert(next);
                    }}
                    className="font-mono-tech inline-flex items-center gap-1.5 rounded-full bg-[#245BCE] px-4 py-1.5 text-white hover:bg-[#467FFF]"
                  >
                    Next <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
