import React from "react";
import { PORTFOLIO } from "../data/portfolioData";
import { SectionHeader } from "./ui";

export function SkillsSection() {
  return (
    <section id="skills" className="border-t border-zinc-200/80 bg-white px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeader eyebrow={PORTFOLIO.skills.eyebrow} title={PORTFOLIO.skills.heading} />

        <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
          {PORTFOLIO.skills.columns.map((col) => (
            <div
              key={col.index}
              className="rounded-2xl border border-zinc-200/90 bg-gradient-to-br from-[#F9FAF9] to-[#F2F5F3] p-7 shadow-[0_6px_24px_rgba(15,23,42,0.03)] transition-colors hover:border-[#0F6B5C]/45"
            >
              <span className="text-xs font-bold tabular-nums tracking-[0.2em] text-[#0F6B5C]">
                {col.index}
              </span>
              <h3 className="mt-3 text-xl font-bold tracking-tight text-[#141416]">{col.title}</h3>
              <ul className="mt-5 space-y-3">
                {col.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F6B5C]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
