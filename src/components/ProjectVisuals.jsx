import React, { useEffect, useState } from "react";
import { prefersReducedMotion, useInView } from "./motion";

function Room({ styled }) {
  const c = styled
    ? { wall: "#DCE9F8", floor: "#C9D6D6", sofa: "#0F6B5C", cushion: "#A9CFC6", window: "#FFFFFF" }
    : { wall: "#E7E5E1", floor: "#CFCBC4", sofa: "#ABA7A0", cushion: "#BDB9B2", window: "#F3F2EF" };
  return (
    <svg viewBox="0 46 400 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <rect width="400" height="300" fill={c.wall} />
      <rect y="215" width="400" height="85" fill={c.floor} />
      <rect x="48" y="45" width="86" height="96" rx="4" fill="#fff" />
      <rect x="54" y="51" width="74" height="84" fill={c.window} />
      <path d="M91 51v84M54 93h74" stroke="#fff" strokeWidth="5" />
      {styled && (
        <g>
          <circle cx="110" cy="70" r="9" fill="#A9CFC6" />
          <path d="M40 38h26c0 45-4 80-16 112H40zM142 38h-26c0 45 4 80 16 112h10z" fill="#fff" opacity=".85" />
          <rect x="172" y="52" width="52" height="66" rx="3" fill="#fff" />
          <circle cx="198" cy="80" r="15" fill="#5FA596" />
          <path d="M178 112c8-18 30-18 40 0z" fill="#0F6B5C" />
          <rect x="236" y="66" width="38" height="38" rx="3" fill="#141416" />
          <path d="M244 96l11-20 11 20z" fill="#A9CFC6" />
          <ellipse cx="205" cy="256" rx="150" ry="25" fill="#F8F8F7" />
          <ellipse cx="205" cy="256" rx="118" ry="17" fill="none" stroke="#5FA596" strokeWidth="3" />
          <path d="M340 236V112" stroke="#141416" strokeWidth="4" />
          <path d="M318 112l10-34h24l10 34z" fill="#A9CFC6" />
          <path d="M340 112l-46 104h92z" fill="#FFFFFF" opacity=".35" />
          <path d="M58 212c-22-26-20-50-14-64 12 14 18 34 16 64zM62 212c-2-36 8-56 24-66 4 22-4 48-22 66zM60 212c-4-30-2-58 4-78 10 22 10 52 0 78z" fill="#0F6B5C" />
          <path d="M42 208h38l-6 34H48z" fill="#fff" />
        </g>
      )}
      <rect x="112" y="156" width="186" height="58" rx="16" fill={c.sofa} />
      <rect x="98" y="180" width="214" height="48" rx="14" fill={c.sofa} />
      <path d="M205 162v60" stroke="#000" opacity=".12" strokeWidth="2" />
      <rect x="126" y="166" width="38" height="34" rx="8" fill={c.cushion} transform="rotate(-8 145 183)" />
      {styled && <rect x="246" y="166" width="38" height="34" rx="8" fill="#5FA596" transform="rotate(8 265 183)" />}
      <path d="M118 228v12M292 228v12" stroke="#141416" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

function RoomVisual() {
  const [ref, inView] = useInView(0.5);
  const [split, setSplit] = useState(88);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (!inView || touched) return;
    if (prefersReducedMotion()) {
      setSplit(50);
      return;
    }
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 2200);
      setSplit(50 + 38 * Math.cos(t * Math.PI * 2.5) * (1 - t) + 0);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, touched]);

  return (
    <div ref={ref} className="room-visual absolute inset-0">
      <Room styled />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
        <Room />
      </div>
      <div className="room-handle" style={{ left: `${split}%` }} aria-hidden="true">
        <span>&#8596;</span>
      </div>
      <span className="visual-tag left-4" aria-hidden="true">Before</span>
      <span className="visual-tag right-4" aria-hidden="true">After</span>
      <input
        type="range"
        min="0"
        max="100"
        value={Math.round(split)}
        aria-label="Compare the illustrated room before and after its makeover"
        onChange={(e) => {
          setTouched(true);
          setSplit(Number(e.target.value));
        }}
      />
    </div>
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
