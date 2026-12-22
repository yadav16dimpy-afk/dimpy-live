import React, { useEffect, useRef, useState } from "react";
import { PORTFOLIO } from "../data/portfolioData";
import { SectionHeader } from "./ui";

const STICKY_TOPS = ["top-20 md:top-24", "top-24 md:top-28", "top-28 md:top-32"];

export function ProjectsSection({ onSelectProject }) {
  const cardRefs = useRef([]);
  const [scales, setScales] = useState([1, 1, 1]);

  useEffect(() => {
    const onScroll = () => {
      const next = PORTFOLIO.projects.map((_, idx) => {
        if (idx === PORTFOLIO.projects.length - 1) return 1;
        const nextCard = cardRefs.current[idx + 1];
        const currCard = cardRefs.current[idx];
        if (!nextCard || !currCard) return 1;
        const currTop = currCard.getBoundingClientRect().top;
        const nextTop = nextCard.getBoundingClientRect().top;
        const overlap = Math.max(0, 420 - (nextTop - currTop));
        const shrink = Math.min(0.06, (overlap / 420) * 0.06);
        return Number((1 - shrink).toFixed(4));
      });
      setScales(next);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="projects" className="border-t border-zinc-200/80 bg-white px-5 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="FEATURED WORK" title="Selected Case Studies" />

        <div className="flex flex-col gap-10 pb-8">
          {PORTFOLIO.projects.map((proj, idx) => (
            <article
              key={proj.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onClick={() => onSelectProject(proj)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectProject(proj);
                }
              }}
              className={`group sticky ${STICKY_TOPS[idx] || "top-24"} cursor-pointer rounded-[32px] border border-zinc-200/90 bg-white p-6 shadow-[0_24px_70px_rgba(15,23,42,0.08)] transition-all duration-200 hover:border-[#0F6B5C]/45 sm:rounded-[40px] sm:p-9`}
              style={{
                transform: `scale(${scales[idx] || 1})`,
                transformOrigin: "center top"
              }}
            >
              {/* Card Header */}
              <div className="mb-7 flex flex-col justify-between gap-4 border-b border-zinc-200/80 pb-6 md:flex-row md:items-end">
                <div className="flex items-start gap-4 sm:gap-6">
                  <span
                    className="font-bold tabular-nums leading-none text-[#0F6B5C]"
                    style={{ fontSize: "clamp(2.1rem, 5vw, 4rem)" }}
                  >
                    {proj.index}
                  </span>
                  <div>
                    <p className="mb-1.5 text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                      {proj.category} &middot; {proj.role} &middot; {proj.date}
                    </p>
                    <h3 className="text-xl font-semibold tracking-tight text-[#141416] sm:text-2xl md:text-3xl">
                      {proj.title}
                    </h3>
                  </div>
                </div>

                <span className="self-start rounded-full border border-[#141416]/25 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#141416] transition-all duration-200 group-hover:border-transparent group-hover:bg-[#0F6B5C] group-hover:text-white md:self-auto">
                  View Case Study &rarr;
                </span>
              </div>

              {/* 2-Column Bento Grid */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-[40%_1fr] sm:gap-5">
                {/* Left Column */}
                <div className="flex flex-col gap-4 sm:gap-5">
                  <div className="rounded-[24px] border border-zinc-200/80 bg-gradient-to-br from-[#F7F9F8] to-[#EEF2F0] p-6 sm:rounded-[30px]">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0F6B5C]">
                      KEY OUTCOME
                    </span>
                    <div className="mt-2 text-4xl font-bold tracking-tight text-[#141416] sm:text-5xl">
                      {proj.kpiValue}
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-zinc-800">{proj.kpiLabel}</p>
                    <p className="mt-1 text-xs text-zinc-500">{proj.kpiSub}</p>
                  </div>

                  <div className="relative min-h-[210px] flex-1 overflow-hidden rounded-[24px] border border-zinc-200/80 bg-zinc-100 sm:rounded-[30px]">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      style={{ objectPosition: proj.imagePos }}
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(11,13,16,0.04) 0%, rgba(11,13,16,0.18) 55%, rgba(11,13,16,0.78) 100%)"
                      }}
                    />
                    <div className="absolute inset-x-5 bottom-4">
                      <span className="text-xs font-medium text-white">
                        {proj.imageCaption}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                {proj.layoutType === "bento4" ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                    {proj.pillars.map((sub) => (
                      <div
                        key={sub.index}
                        className="flex flex-col justify-between rounded-[24px] border border-zinc-200/80 bg-[#F9FAF9] p-5 transition-colors hover:border-[#0F6B5C]/45 sm:rounded-[30px] sm:p-6"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F6B5C]">
                            {sub.label}
                          </span>
                          <span className="text-sm font-bold tabular-nums text-[#0F6B5C]">
                            {sub.index}
                          </span>
                        </div>
                        <p className="mt-5 text-sm leading-relaxed text-zinc-700">
                          {sub.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col justify-between gap-4">
                    {proj.phases.map((ph) => (
                      <div
                        key={ph.phase}
                        className="flex flex-1 flex-col justify-center rounded-[24px] border border-zinc-200/80 bg-gradient-to-br from-[#F9FAF9] to-[#F2F5F3] p-5 transition-colors hover:border-[#0F6B5C]/45 sm:rounded-[28px] sm:px-6"
                      >
                        <div className="mb-1.5 flex items-center gap-3">
                          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F6B5C]">
                            {ph.phase}
                          </span>
                          <span className="h-1 w-1 rounded-full bg-[#0F6B5C]" />
                          <h4 className="text-base font-semibold text-[#141416]">{ph.title}</h4>
                        </div>
                        <p className="text-sm leading-relaxed text-zinc-600">{ph.detail}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
