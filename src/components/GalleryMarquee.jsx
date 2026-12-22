import React, { useEffect, useRef, useState } from "react";
import { PORTFOLIO } from "../data/portfolioData";
import { SectionHeader } from "./ui";

function MarqueeTile({ item }) {
  if (item.type === "stat") {
    return (
      <div className="flex h-[270px] w-[420px] shrink-0 flex-col justify-between rounded-2xl border border-zinc-200/90 bg-gradient-to-br from-[#F7F9F8] to-[#EEF2F0] p-8 shadow-[0_8px_28px_rgba(15,23,42,0.04)]">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0F6B5C]">
          {item.label}
        </span>
        <div>
          <div className="text-5xl font-bold tracking-tight text-[#141416]">{item.value}</div>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">{item.detail}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative h-[270px] w-[420px] shrink-0 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-[0_8px_28px_rgba(15,23,42,0.05)]">
      <img
        src={item.src}
        alt={item.tag}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        style={{ objectPosition: item.pos || "center center" }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(11,13,16,0.04) 0%, rgba(11,13,16,0.18) 52%, rgba(11,13,16,0.82) 100%)"
        }}
      />
      <div className="absolute inset-x-6 bottom-5">
        <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6EE7D0]">
          {item.tag}
        </span>
        <p className="mt-1 text-sm font-medium text-white">{item.caption}</p>
      </div>
    </div>
  );
}

export function GalleryMarquee() {
  const sectionRef = useRef(null);
  const [shiftX, setShiftX] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const travel = (vh - rect.top) * 0.28;
      setShiftX(travel);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const row1Cards = [...PORTFOLIO.gallery.row1, ...PORTFOLIO.gallery.row1];
  const row2Cards = [...PORTFOLIO.gallery.row2, ...PORTFOLIO.gallery.row2];

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="overflow-hidden border-t border-zinc-200/80 bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeader eyebrow={PORTFOLIO.gallery.eyebrow} title={PORTFOLIO.gallery.heading} />
      </div>

      <div className="flex flex-col gap-3.5">
        <div
          className="flex gap-3.5 pl-4"
          style={{
            transform: `translate3d(${(-shiftX).toFixed(1)}px, 0, 0)`,
            willChange: "transform"
          }}
        >
          {row1Cards.map((item, idx) => (
            <MarqueeTile key={`r1-${idx}`} item={item} />
          ))}
        </div>

        <div
          className="flex -ml-[420px] gap-3.5"
          style={{
            transform: `translate3d(${shiftX.toFixed(1)}px, 0, 0)`,
            willChange: "transform"
          }}
        >
          {row2Cards.map((item, idx) => (
            <MarqueeTile key={`r2-${idx}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
