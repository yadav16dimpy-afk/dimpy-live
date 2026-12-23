import React, { useEffect, useState } from "react";
import { prefersReducedMotion, useInView } from "./motion";

const ROOM_STYLES = [
  { src: "./assets/roomly-warm-minimal.jpg", name: "Warm minimal", pos: "center 58%" },
  { src: "./assets/roomly-earthy-retreat.jpg", name: "Earthy retreat" },
  { src: "./assets/roomly-coastal-calm.jpg", name: "Coastal calm" },
  { src: "./assets/roomly-modern-indian.jpg", name: "Modern Indian" }
];

// Fades through the room styles offered on the Roomly site; tap for the next one.
function RoomVisual() {
  const [ref, inView] = useInView(0.3);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView || prefersReducedMotion()) return;
    const timer = setTimeout(() => setCurrent((c) => (c + 1) % ROOM_STYLES.length), 2800);
    return () => clearTimeout(timer);
  }, [inView, current]);

  return (
    <button
      ref={ref}
      type="button"
      className="room-visual"
      aria-label={`Roomly room style: ${ROOM_STYLES[current].name}. Show the next style`}
      onClick={() => setCurrent((c) => (c + 1) % ROOM_STYLES.length)}
    >
      {ROOM_STYLES.map((style, i) => (
        <img key={style.name} src={style.src} alt="" className={i === current ? "is-current" : ""} style={{ objectPosition: style.pos }} />
      ))}
      <span className="room-logo"><img src="./assets/roomly-logo.png" alt="" /></span>
      <span key={current} className="visual-tag right-4">{ROOM_STYLES[current].name}</span>
    </button>
  );
}

function StallVisual() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <img src="./assets/cyberhub-stall.jpg" alt="House of Ether stall at Cyber Hub" className="slow-zoom h-full w-full object-cover" style={{ objectPosition: "center 56%" }} />
      {[12, 28, 47, 66, 84].map((left, i) => (
        <span key={left} className="makhana" style={{ left: `${left}%`, animationDelay: `${i * -1.7}s` }} aria-hidden="true" />
      ))}
    </div>
  );
}

function PathVisual() {
  const [ref, inView] = useInView(0.4);
  const stops = [
    { x: 60, y: 230, label: "Day 1" },
    { x: 200, y: 150, label: "Meet your buddy" },
    { x: 340, y: 70, label: "Up and running" }
  ];
  return (
    <div ref={ref} className={`path-visual absolute inset-0 ${inView ? "is-in" : ""}`}>
      <svg viewBox="0 38 400 250" className="h-full w-full" role="img" aria-label="Onboarding path: day one, meet your buddy, up and running">
        <path d="M60 230C140 230 120 150 200 150S260 70 340 70" fill="none" stroke="#0F6B5C" strokeOpacity=".15" strokeWidth="6" strokeLinecap="round" />
        <path className="path-draw" pathLength="1" d="M60 230C140 230 120 150 200 150S260 70 340 70" fill="none" stroke="#0F6B5C" strokeWidth="6" strokeLinecap="round" />
        {stops.map((s, i) => (
          <g key={s.label} className="path-stop" style={{ transitionDelay: `${i * 650}ms` }}>
            <circle cx={s.x} cy={s.y} r="19" fill="#0F6B5C" />
            <circle cx={s.x} cy={s.y - 5} r="5" fill="#fff" />
            <path d={`M${s.x - 9} ${s.y + 10}a9 8 0 0 1 18 0z`} fill="#fff" />
            {i > 0 && (
              <g>
                <circle cx={s.x + 27} cy={s.y} r="15" fill="#FFFFFF" />
                <circle cx={s.x + 27} cy={s.y - 4} r="4" fill="#0B4F44" />
                <path d={`M${s.x + 20} ${s.y + 8}a7 6 0 0 1 14 0z`} fill="#0B4F44" />
              </g>
            )}
            <text x={s.x} y={s.y + 44} textAnchor="middle" fill="#141416" fontSize="15" fontWeight="600">{s.label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function ChartVisual() {
  const [ref, inView] = useInView(0.4);
  return (
    <div ref={ref} className={`chart-visual absolute inset-0 ${inView ? "is-in" : ""}`}>
      <div className="chart-panel">
        <div className="chart-bars" aria-hidden="true">
          {[46, 68, 54, 82, 95].map((h, i) => (
            <span key={i} style={{ height: `${h}%`, transitionDelay: `${i * 110}ms` }} />
          ))}
        </div>
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
          <path className="chart-line" d="M2 30C16 26 20 12 34 18S54 32 68 20 86 8 98 6" fill="none" stroke="#5FA596" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
        </svg>
        <p>Illustration, not real data</p>
      </div>
    </div>
  );
}

const VISUALS = { room: RoomVisual, stall: StallVisual, path: PathVisual, chart: ChartVisual };

export function ProjectVisual({ type }) {
  const Visual = VISUALS[type];
  return <Visual />;
}
