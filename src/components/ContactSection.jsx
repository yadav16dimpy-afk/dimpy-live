import React, { useState } from "react";
import { Check, Copy, ExternalLink, Mail } from "lucide-react";
import { PORTFOLIO } from "../data/portfolioData";
import { MagneticButton, SectionHeader } from "./ui";

export function ContactSection({ onOpenContact }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
    navigator.clipboard?.writeText(PORTFOLIO.owner.email).catch(() => {});
  };

  return (
    <section
      id="contact"
      className="rounded-t-[36px] border-t border-zinc-200 bg-gradient-to-b from-[#F4F5F3] via-[#F8F8F7] to-white px-5 pt-24 pb-12 sm:rounded-t-[48px] sm:px-6 sm:pt-32 md:rounded-t-[56px]"
    >
      <div className="mx-auto max-w-4xl text-center">
        <SectionHeader eyebrow={PORTFOLIO.contact.eyebrow} title={PORTFOLIO.contact.heading} />

        {/* 2-Column Contact Cards */}
        <div className="grid grid-cols-1 gap-4 text-left sm:mx-auto sm:max-w-2xl sm:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-[0_6px_20px_rgba(15,23,42,0.04)] transition-colors hover:border-[#0F6B5C]/45">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F6B5C]">
                <Mail className="h-3.5 w-3.5" /> EMAIL
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 rounded-full border border-zinc-300 px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition hover:border-[#0F6B5C] hover:text-[#0F6B5C]"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-[#0F6B5C]" /> Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" /> Copy
                  </>
                )}
              </button>
            </div>
            <a
              href={`mailto:${PORTFOLIO.owner.email}`}
              className="mt-4 block break-words text-xs font-medium text-[#141416] hover:text-[#0F6B5C] sm:text-[13px]"
            >
              {PORTFOLIO.owner.email}
            </a>
          </div>

          <a
            href={PORTFOLIO.owner.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col justify-between rounded-2xl border border-zinc-200/90 bg-white p-5 shadow-[0_6px_20px_rgba(15,23,42,0.04)] transition-colors hover:border-[#0F6B5C]/45"
          >
            <span className="inline-flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F6B5C]">
              LINKEDIN
              <ExternalLink className="h-3.5 w-3.5" />
            </span>
            <span className="mt-4 block text-sm font-medium text-[#141416]">
              /in/dimpyadav10
            </span>
          </a>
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

        {/* Footer */}
        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-zinc-200 pt-8 text-xs text-zinc-500 sm:flex-row">
          <span>
            &copy; {new Date().getFullYear()} {PORTFOLIO.owner.name} &middot; Masters&rsquo; Union PGP HR &amp; OB &rsquo;27
          </span>
          <div className="flex items-center gap-6">
            <a
              href={PORTFOLIO.owner.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#0F6B5C]"
            >
              LinkedIn &#8599;
            </a>
            <a
              href={PORTFOLIO.owner.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-[#0F6B5C]"
            >
              1-Page CV &#8599;
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
