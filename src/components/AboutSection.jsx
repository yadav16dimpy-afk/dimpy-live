import React, { useEffect, useMemo, useRef, useState } from "react";
import { PORTFOLIO } from "../data/portfolioData";
import { MagneticButton, SectionHeader } from "./ui";

export function AboutSection({ onOpenContact }) {
  const sectionRef = useRef(null);
  const [revealRatio, setRevealRatio] = useState(0);

  const chars = useMemo(() => Array.from(PORTFOLIO.about.bio), []);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const start = vh * 0.88;
      const end = vh * 0.2;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
      setRevealRatio(progress);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="flex min-h-[88vh] items-center border-y border-zinc-200/80 bg-white px-6 py-24 sm:py-32"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <SectionHeader eyebrow={PORTFOLIO.about.eyebrow} title={PORTFOLIO.about.heading} />

        <p
          className="mx-auto max-w-[680px] text-lg font-normal leading-relaxed text-[#141416] sm:text-xl sm:leading-relaxed"
          aria-label={PORTFOLIO.about.bio}
        >
          {chars.map((ch, idx) => {
            const charThreshold = idx / chars.length;
            const op = revealRatio >= charThreshold ? 1 : 0.25;
            return (
              <span
                key={idx}
                style={{
                  opacity: op,
                  transition: "opacity 140ms ease-out"
                }}
              >
                {ch}
              </span>
            );
          })}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-y border-zinc-200 px-4 py-4">
          {PORTFOLIO.about.credentials.map((cred, idx) => (
            <React.Fragment key={cred}>
              {idx > 0 && <span className="hidden text-[#0F6B5C]/70 sm:inline">&middot;</span>}
              <span className="text-xs font-medium tracking-wide text-zinc-600 sm:text-sm">
                {cred}
              </span>
            </React.Fragment>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton variant="primary" onClick={onOpenContact}>
            Contact Me &rarr;
          </MagneticButton>
          <MagneticButton
            variant="secondary"
            href={PORTFOLIO.owner.resumeUrl}
            download="Dimpy_Yadav_CV.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Download Resume &darr;
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
