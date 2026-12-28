import React, { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { PORTFOLIO } from "../data/portfolioData";
import { CountUp, Reveal, Title, useInView } from "./motion";
import { ProjectVisual } from "./ProjectVisuals";
import { MagneticButton } from "./ui";

export function Ticker() {
  const words = [...PORTFOLIO.ticker, ...PORTFOLIO.ticker];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((half) => (
          <div key={half}>
            {words.map((w, i) => (
              <span key={i}>{w}<i /></span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AboutSection() {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);
  const words = PORTFOLIO.about.line.split(" ");

  useEffect(() => {
    const onScroll = () => {
      const top = ref.current?.getBoundingClientRect().top ?? 0;
      const vh = window.innerHeight;
      setProgress(Math.max(0, Math.min(1, (vh * 0.85 - top) / (vh * 0.5))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="about" className="section">
      <h2 ref={ref} className="about-line" aria-label={PORTFOLIO.about.line}>
        {words.map((w, i) => (
          <span key={i} aria-hidden="true" className={progress > i / words.length ? "is-lit" : ""}>{w} </span>
        ))}
      </h2>
      <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 text-center sm:mt-20 lg:grid-cols-4">
        {PORTFOLIO.about.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 90}>
            <div className="big-number"><CountUp value={s.value} /></div>
            <p className="mt-2 text-base text-zinc-600">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ProjectsSection({ onSelectProject }) {
  return (
    <section id="projects" className="section">
      <Title>Things I've made</Title>
      <div className="project-grid mt-10 sm:mt-12">
        {PORTFOLIO.projects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 120}>
          <article className="glass project-card">
            <div className={"project-visual"}><ProjectVisual type={p.visual} /></div>
            <div className="project-copy">
              <div>
                <p className="text-sm font-medium text-zinc-600">{p.role} · {p.date}</p>
                <div className="flex items-center justify-between gap-3">
                  <h3>{p.title}</h3>
                  {p.link && (
                    <a className="project-link" href={p.link.href} target="_blank" rel="noreferrer">{p.link.label} &#8599;</a>
                  )}
                </div>
                <p className="mt-2 text-base leading-snug">{p.line}</p>
              </div>
              <div className="flex items-end justify-between gap-4">
                <dl className="flex gap-6">
                  {p.metrics.map((m) => (
                    <div key={m.label} className="flex flex-col-reverse">
                      <dt className="text-sm text-zinc-600">{m.label}</dt>
                      <dd className="display-type text-3xl text-[#0F6B5C]"><CountUp value={m.value} /></dd>
                    </div>
                  ))}
                </dl>
                <button type="button" className="round-btn" onClick={() => onSelectProject(p)} aria-label={`More about ${p.title}`}><Plus className="h-5 w-5" /></button>
              </div>
            </div>
          </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ExperienceSection() {
  const [ref, inView] = useInView(0.15);
  return (
    <section id="experience" className="section">
      <Title>Where I've worked</Title>
      <div ref={ref} className={`timeline ${inView ? "is-in" : ""}`}>
        {PORTFOLIO.experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 180} className="timeline-item">
            <p className="text-base font-semibold text-[#0F6B5C]">{job.period}</p>
            <div>
              <h3 className="display-type text-3xl sm:text-4xl">{job.company}</h3>
              <p className="mt-1 text-base text-zinc-600">{job.role}</p>
              <p className="mt-3 max-w-xl text-lg">{job.impact}</p>
              <dl className="impact-grid">
                {job.numbers.map((n) => (
                  <div key={n.label} className="glass impact-tile">
                    <dt>{n.label}</dt>
                    <dd className="display-type"><CountUp value={n.value} /></dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function TiltCard({ win }) {
  const ref = useRef(null);
  const tilt = (e) => {
    if (e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 12}deg`);
    ref.current.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 12}deg`);
  };
  const reset = () => {
    ref.current.style.setProperty("--rx", "0deg");
    ref.current.style.setProperty("--ry", "0deg");
  };
  return (
    <div ref={ref} className="glass tilt-card" onPointerMove={tilt} onPointerLeave={reset}>
      <div className="big-number"><CountUp value={win.value} /></div>
      <div>
        <h3 className="text-lg font-bold">{win.title}</h3>
        <p className="mt-1 text-sm text-zinc-600">{win.detail}</p>
      </div>
    </div>
  );
}

export function WinsSection() {
  return (
    <section id="wins" className="section">
      <Title>Small wins, big smiles</Title>
      <div className="mt-12 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-4 lg:grid-cols-4">
        {PORTFOLIO.wins.map((w, i) => (
          <Reveal key={w.title} delay={i * 90}><TiltCard win={w} /></Reveal>
        ))}
      </div>
    </section>
  );
}

const SCATTER = [
  { x: "1%", y: "9%", r: -7 },
  { x: "27%", y: "20%", r: 4 },
  { x: "53%", y: "7%", r: -4 },
  { x: "78%", y: "17%", r: 7 }
];

function PhotoPhone({ photo, spot, z, onGrab }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const drag = useRef(null);
  return (
    <figure
      className="photo-phone"
      style={{ "--x": spot.x, "--y": spot.y, "--r": `${spot.r}deg`, "--dx": `${pos.x}px`, "--dy": `${pos.y}px`, zIndex: z }}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse") return;
        e.preventDefault();
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
        onGrab();
      }}
      onPointerMove={(e) => drag.current && setPos({ x: e.clientX - drag.current.x, y: e.clientY - drag.current.y })}
      onPointerUp={() => (drag.current = null)}
      onPointerCancel={() => (drag.current = null)}
    >
      <img src={photo.src} alt={photo.caption} draggable="false" loading="lazy" style={{ objectPosition: photo.pos }} />
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );
}

export function PhotosSection() {
  const [ref, inView] = useInView(0.25);
  const [order, setOrder] = useState([0, 1, 2, 3]);
  return (
    <section id="photos" className="section">
      <Title>Off the CV</Title>
      <p className="mt-3 hidden text-center text-base text-zinc-600 md:block">Go on, move the photos around.</p>
      <div ref={ref} className={`photo-table ${inView ? "is-in" : ""}`}>
        {PORTFOLIO.photos.map((p, i) => (
          <PhotoPhone key={p.src} photo={p} spot={SCATTER[i]} z={order.indexOf(i) + 1} onGrab={() => setOrder((o) => [...o.filter((n) => n !== i), i])} />
        ))}
      </div>
    </section>
  );
}

export function LearningSection() {
  return (
    <section id="education" className="pb-20 sm:pb-28">
      <div className="section !pb-0">
        <Title>Always learning</Title>
        <ul className="glass edu-panel">
          {PORTFOLIO.education.map((e, i) => (
            <li key={e.name} className="edu-item">
              <Reveal delay={i * 80} className="edu-row">
                <strong>{e.name}</strong>
                <span>{e.detail}</span>
                <span className="text-zinc-500">{e.period}</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
      <h3 className="sr-only">Skills</h3>
      <div className="skill-rows">
        {PORTFOLIO.skills.map((row, r) => (
          <div key={r} className={`skill-track ${r ? "is-reverse" : ""}`}>
            {[0, 1].map((half) => (
              <ul key={half} aria-hidden={half === 1}>
                {row.map((s) => <li key={s} className="glass">{s}</li>)}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export function ContactSection({ onOpenContact }) {
  const { owner } = PORTFOLIO;
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(owner.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${owner.email}`;
    }
  };
  return (
    <section id="contact" className="contact-band">
      <div className="mx-auto max-w-5xl">
        <Title>Let's talk people</Title>
        <button type="button" onClick={copyEmail} className="email-btn">
          {owner.email}
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <MagneticButton variant="primary" onClick={onOpenContact}>Say hello</MagneticButton>
          <MagneticButton variant="secondary" href={owner.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn</MagneticButton>
          <MagneticButton variant="secondary" href={owner.resumeUrl} target="_blank" rel="noreferrer">See my CV</MagneticButton>
        </div>
        <footer className="mt-24 text-sm text-zinc-600">© {new Date().getFullYear()} {owner.name}</footer>
      </div>
    </section>
  );
}
