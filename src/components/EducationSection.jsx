import React from "react";
import { PORTFOLIO } from "../data/portfolioData";
import { SectionHeader } from "./ui";

export function EducationSection() {
  return (
    <section
      id="education"
      className="rounded-t-[36px] border-t border-zinc-200 bg-gradient-to-b from-[#F4F5F3] via-[#F8F8F7] to-white px-5 py-24 sm:rounded-t-[48px] sm:px-6 sm:py-32 md:rounded-t-[56px]"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeader eyebrow={PORTFOLIO.education.eyebrow} title={PORTFOLIO.education.heading} />

        <div className="divide-y divide-zinc-200 border-t border-zinc-200">
          {PORTFOLIO.education.items.map((edu) => (
            <div key={edu.index} className="flex flex-col gap-5 py-10 sm:flex-row sm:gap-10">
              <div className="shrink-0 sm:w-[110px] md:w-[140px]">
                <span
                  className="font-bold tabular-nums leading-none text-[#0F6B5C]"
                  style={{ fontSize: "clamp(2.1rem, 5vw, 4rem)" }}
                >
                  {edu.index}
                </span>
              </div>

              <div className="flex-1">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="text-xl font-bold tracking-tight text-[#141416] sm:text-2xl">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-base font-semibold text-[#0F6B5C]">{edu.program}</p>
                  </div>
                  <p className="text-sm font-medium text-zinc-500">{edu.period}</p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-base">
                  {edu.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
