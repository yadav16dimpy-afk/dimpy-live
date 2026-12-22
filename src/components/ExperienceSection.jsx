import React from "react";
import { PORTFOLIO } from "../data/portfolioData";
import { SectionHeader } from "./ui";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="rounded-t-[36px] border-t border-zinc-200 bg-gradient-to-b from-[#F4F5F3] via-[#F8F8F7] to-white px-5 py-24 sm:rounded-t-[48px] sm:px-6 sm:py-32 md:rounded-t-[56px]"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeader eyebrow={PORTFOLIO.experience.eyebrow} title={PORTFOLIO.experience.heading} />

        <div className="divide-y divide-zinc-200 border-t border-zinc-200">
          {PORTFOLIO.experience.roles.map((role) => (
            <div key={role.index} className="flex flex-col gap-6 py-12 sm:flex-row sm:gap-10">
              <div className="shrink-0 sm:w-[110px] md:w-[140px]">
                <span
                  className="font-bold tabular-nums leading-none text-[#0F6B5C]"
                  style={{ fontSize: "clamp(2.1rem, 5vw, 4rem)" }}
                >
                  {role.index}
                </span>
              </div>

              <div className="flex-1">
                <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-[#141416] sm:text-3xl">
                      {role.company}
                    </h3>
                    <p className="mt-1 text-base font-semibold text-[#0F6B5C]">{role.role}</p>
                  </div>
                  <p className="text-sm font-medium text-zinc-500">
                    {role.period} &middot; {role.location}
                  </p>
                </div>

                <div className="space-y-6">
                  {role.groups.map((grp) => (
                    <div key={grp.title}>
                      <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F6B5C]">
                        {grp.title}
                      </h4>
                      <ul className="space-y-2.5">
                        {grp.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-zinc-700 sm:text-base">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F6B5C]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Key Achievements & Highlights */}
        <div className="mt-16 border-t border-zinc-200 pt-14">
          <div className="mb-8 flex flex-col items-center text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#0F6B5C]">
              RECOGNITION &amp; AWARDS
            </p>
            <h3 className="text-2xl font-bold tracking-tight text-[#141416] sm:text-3xl">
              Key Achievements &amp; Highlights
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
            {PORTFOLIO.experience.achievements.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-zinc-200/90 bg-white p-6 shadow-[0_6px_24px_rgba(15,23,42,0.04)] transition-colors hover:border-[#0F6B5C]/45"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0F6B5C]">
                  {item.tag}
                </span>
                <h4 className="mt-2 text-lg font-semibold text-[#141416]">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
