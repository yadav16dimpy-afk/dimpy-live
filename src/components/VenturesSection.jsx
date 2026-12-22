import React from "react";
import { PORTFOLIO } from "../data/portfolioData";
import { SectionHeader } from "./ui";

export function VenturesSection() {
  return (
    <section id="ventures" className="border-t border-zinc-200/80 bg-white px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeader eyebrow={PORTFOLIO.ventures.eyebrow} title={PORTFOLIO.ventures.heading} />

        {/* 4-Column Metric Strip */}
        <div className="mb-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PORTFOLIO.ventures.stats.map((st) => (
            <div
              key={st.label}
              className="rounded-2xl border border-zinc-200/90 bg-gradient-to-br from-[#F7F9F8] to-[#EEF2F0] p-6"
            >
              <div className="text-3xl font-bold tracking-tight text-[#141416] sm:text-4xl">
                {st.value}
              </div>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6B5C]">
                {st.label}
              </p>
            </div>
          ))}
        </div>

        {/* Numbered 01-03 Rows */}
        <div className="divide-y divide-zinc-200 border-t border-zinc-200">
          {PORTFOLIO.ventures.items.map((item) => (
            <div key={item.index} className="flex flex-col gap-5 py-10 sm:flex-row sm:gap-10">
              <div className="shrink-0 sm:w-[110px] md:w-[140px]">
                <span
                  className="font-bold tabular-nums leading-none text-[#0F6B5C]"
                  style={{ fontSize: "clamp(2.1rem, 5vw, 4rem)" }}
                >
                  {item.index}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold tracking-tight text-[#141416] sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6B5C]">
                  {item.meta}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-700 sm:text-base">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
