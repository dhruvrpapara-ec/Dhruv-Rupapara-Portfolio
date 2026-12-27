import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import { PROFILE } from "../../data/profile";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Visitor"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <footer
      id="contact"
      className="bg-[#080E1B] text-white pt-24 md:pt-32 pb-12 border-t border-[var(--border-dark)]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 pb-20 border-b border-[var(--border-dark)]">
          {/* Left: Closing Headline & Direct Contact */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="font-mono-tech text-[#8BB5FF] mb-5">07 / Contact</p>
              <h2 className="type-section text-white">
                Have an Idea Worth Building?{" "}
                <span className="font-editorial font-normal text-[#8BB5FF] block mt-1">
                  Let&apos;s Connect.
                </span>
              </h2>
              <p className="mt-6 max-w-lg text-base text-[#DCE7F8]/75 leading-relaxed">
                Open to leadership collaborations, institutional initiatives, internships, and
                management opportunities.
              </p>
            </div>

            <div className="mt-10 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group inline-flex items-center gap-3 text-xl md:text-2xl font-semibold text-white hover:text-[#8BB5FF] transition-colors"
                >
                  <Mail className="h-5 w-5 text-[#467FFF]" />
                  <span>{PROFILE.email}</span>
                  <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#101C32] px-3 py-1 font-mono-tech text-[10px] text-[#DCE7F8] hover:border-[#467FFF] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#8BB5FF]" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" /> Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap gap-6 pt-2 text-sm text-[#DCE7F8]/75">
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#467FFF]" />
                  {PROFILE.phone}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#467FFF]" />
                  {PROFILE.location}
                </span>
              </div>

              <div className="flex flex-wrap gap-6 pt-4">
                {PROFILE.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="nav-underline font-mono-tech text-[#DCE7F8] hover:text-white"
                  >
                    {s.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Clean Accessible Contact Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="rounded-lg border border-[var(--border-dark)] bg-[#101C32]/70 p-7 md:p-10 space-y-5"
            >
              <div>
                <label htmlFor="contact-name" className="block font-mono-tech text-[#8BB5FF] mb-2">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="w-full rounded-md border border-[var(--border-dark)] bg-[#080E1B] px-4 py-3 text-sm text-white placeholder-[#718096] focus:border-[#467FFF] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block font-mono-tech text-[#8BB5FF] mb-2">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-md border border-[var(--border-dark)] bg-[#080E1B] px-4 py-3 text-sm text-white placeholder-[#718096] focus:border-[#467FFF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-[#8BB5FF] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Share your inquiry, collaboration, or opportunity..."
                  className="w-full rounded-md border border-[var(--border-dark)] bg-[#080E1B] px-4 py-3 text-sm text-white placeholder-[#718096] focus:border-[#467FFF] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#245BCE] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#467FFF]"
                >
                  Send Message
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                {submitted && (
                  <span className="text-xs text-[#8BB5FF]" role="status">
                    Opening your email client…
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[11px] text-[#DCE7F8]/60">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · CHARUSAT
          </p>
          <a href="#top" className="hover:text-white transition-colors">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
