import React, { useEffect, useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { PORTFOLIO } from "../data/portfolioData";
import { MagneticButton } from "./ui";

export function CaseStudyModal({ project, onClose, onConnect }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="caseModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-[28px] border border-zinc-200 bg-white p-5 text-[#141416] shadow-2xl sm:rounded-[36px] sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-zinc-200 bg-zinc-50 text-[#141416] transition hover:border-[#0F6B5C] hover:text-[#0F6B5C] sm:right-6 sm:top-6"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-2 flex items-center gap-3 pr-12">
          <span className="text-xl font-bold tabular-nums text-[#0F6B5C] sm:text-2xl">{project.index}</span>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F6B5C]">
            {project.category} &middot; {project.date}
          </span>
        </div>

        <h3 id="caseModalTitle" className="pr-10 text-2xl font-bold tracking-tight text-[#141416] sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm font-semibold text-[#0F6B5C]">{project.role}</p>

        {/* 3-Column Metrics Strip */}
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {project.modal.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-zinc-200/80 bg-gradient-to-br from-[#F7F9F8] to-[#EEF2F0] p-4"
            >
              <strong className="block text-2xl font-bold text-[#141416]">
                {m.value}
              </strong>
              <span className="mt-0.5 block text-xs text-zinc-600">{m.label}</span>
            </div>
          ))}
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F6B5C]">
              EXECUTIVE SUMMARY
            </h4>
            <p className="text-sm leading-relaxed text-zinc-700">
              {project.modal.summary}
            </p>
          </div>

          <div>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F6B5C]">
              KEY OUTCOMES
            </h4>
            <ul className="space-y-2">
              {project.modal.outcomes.map((o, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F6B5C]" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-2 pt-1">
            {project.modal.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-5">
          <span className="text-xs text-zinc-500">
            Want to walk through this initiative together?
          </span>
          <MagneticButton
            variant="primary"
            onClick={() => {
              onClose();
              onConnect();
            }}
          >
            Connect &rarr;
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}

export function ContactModal({ open, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(PORTFOLIO.contact.topics[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
    navigator.clipboard?.writeText(PORTFOLIO.owner.email).catch(() => {});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const subject = encodeURIComponent(`[Portfolio] ${topic} — from ${name || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nReply Email: ${email}\nTopic: ${topic}\n\n${message}`
    );
    window.location.href = `mailto:${PORTFOLIO.owner.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contactModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[28px] border border-zinc-200 bg-white p-6 text-[#141416] shadow-2xl sm:rounded-[36px] sm:p-9">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-zinc-200 bg-zinc-50 text-[#141416] transition hover:border-[#0F6B5C] hover:text-[#0F6B5C]"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0F6B5C]">
          DIRECT MESSAGE
        </p>
        <h3 id="contactModalTitle" className="mt-2 pr-10 text-2xl font-bold tracking-tight text-[#141416] sm:text-3xl">
          Start a Conversation
        </h3>

        {/* Quick Copyable Email / Social Bar */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200 bg-[#F8F8F7] px-4 py-3">
          <div className="min-w-0">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0F6B5C]">
              EMAIL
            </span>
            <span className="block truncate text-xs font-medium text-[#141416]">
              {PORTFOLIO.owner.email}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs font-medium text-[#141416] transition hover:border-[#0F6B5C] hover:text-[#0F6B5C]"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#0F6B5C]" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
            <a
              href={PORTFOLIO.owner.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs font-medium text-[#141416] transition hover:border-[#0F6B5C] hover:text-[#0F6B5C]"
            >
              LinkedIn &#8599;
            </a>
          </div>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-2xl border border-[#0F6B5C]/30 bg-[#F7F9F8] p-6 text-center">
            <p className="text-lg font-semibold text-[#141416]">Thanks, {name || "there"}!</p>
            <p className="mt-2 text-sm text-zinc-600">
              Your email draft to{" "}
              <span className="font-semibold text-[#0F6B5C]">{PORTFOLIO.owner.email}</span> is ready.
              You can also copy the email above or connect directly on LinkedIn.
            </p>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-4 rounded-full border border-zinc-300 bg-white px-5 py-2 text-xs font-semibold text-[#141416] transition hover:border-[#0F6B5C]"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-zinc-600">Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-zinc-300 bg-[#F8F8F7] px-4 py-2.5 text-sm text-[#141416] outline-none transition focus:border-[#0F6B5C] focus:bg-white"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-zinc-600">Email</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-zinc-300 bg-[#F8F8F7] px-4 py-2.5 text-sm text-[#141416] outline-none transition focus:border-[#0F6B5C] focus:bg-white"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-zinc-600">Topic</span>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-xl border border-zinc-300 bg-[#F8F8F7] px-4 py-2.5 text-sm text-[#141416] outline-none transition focus:border-[#0F6B5C] focus:bg-white"
              >
                {PORTFOLIO.contact.topics.map((tp) => (
                  <option key={tp} value={tp}>
                    {tp}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-zinc-600">Message</span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or collaboration..."
                className="w-full rounded-xl border border-zinc-300 bg-[#F8F8F7] px-4 py-2.5 text-sm text-[#141416] outline-none transition focus:border-[#0F6B5C] focus:bg-white"
              />
            </label>

            <MagneticButton type="submit" variant="primary" className="w-full">
              Send Message &rarr;
            </MagneticButton>
          </form>
        )}
      </div>
    </div>
  );
}
