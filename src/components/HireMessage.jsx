import React, { useEffect, useRef, useState } from "react";
import { MessageCircle } from "lucide-react";
import { PORTFOLIO } from "../data/portfolioData";
import { prefersReducedMotion, Title, useInView } from "./motion";

const clamp = (n) => Math.max(0, Math.min(1, n));
const ease = (t) => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;

// A message that leaves the title phone and follows the scroll down to the chat phone.
export function FlyingMessage() {
  const ref = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame = 0;
    const place = () => {
      frame = 0;
      const el = ref.current;
      const target = document.getElementById("hirePhone");
      if (!el || !target) return;
      const w = document.documentElement.clientWidth;
      const h = window.innerHeight;
      const y = window.scrollY;
      const phone = target.getBoundingClientRect();
      const leave = ease(clamp((y - h * 0.12) / (h * 0.65)));
      const land = ease(clamp((h * 0.95 - phone.top) / (h * 0.55)));
      const laneX = w < 1300 ? w - 16 : w - 46;
      const laneY = h * (0.5 + 0.16 * Math.sin(y / 380));
      const x = mix(mix(w / 2, laneX, leave), phone.left + phone.width / 2, land);
      const top = mix(mix(h * 0.6, laneY, leave), phone.top + 150, land);
      const visible = y > h * 0.12 && land < 1;
      el.style.transform = `translate3d(${x}px, ${top}px, 0) translate(-50%, -50%) rotate(${Math.sin(y / 260) * 12}deg) scale(${mix(1, 1.35, land)})`;
      el.style.opacity = visible ? Math.min(1, leave * 5, (1 - land) * 4) : 0;
      el.style.visibility = visible ? "visible" : "hidden";
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(place);
    };
    place();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <a ref={ref} href="#why" className="flying-message" aria-label="Skip to the message: why hire me?">
      <MessageCircle className="h-5 w-5" fill="currentColor" />
      <span aria-hidden="true">1</span>
    </a>
  );
}

export function HireSection({ onOpenContact }) {
  const { messages, preview } = PORTFOLIO.hire;
  const [ref, inView] = useInView(0.45);
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(0);
  const done = shown >= messages.length;

  // Notification arrives, the chat opens, then the messages come in one by one.
  useEffect(() => {
    if (!inView || done) return;
    if (prefersReducedMotion()) {
      setOpen(true);
      setShown(messages.length);
      return;
    }
    const timer = open
      ? setTimeout(() => setShown((n) => n + 1), shown === 0 ? 900 : 1250)
      : setTimeout(() => setOpen(true), 2000);
    return () => clearTimeout(timer);
  }, [inView, open, shown, done, messages.length]);

  return (
    <section id="why" className="section !pb-8">
      <Title>Why hire me?</Title>
      <div ref={ref} id="hirePhone" className={`hire-phone ${inView ? "has-message" : ""} ${open ? "is-open" : ""}`}>
        <div className="hire-lock" inert={open ? "" : undefined}>
          <p className="hire-lock-time" aria-hidden="true">9:41</p>
          <button type="button" className="glass hire-notice" onClick={() => setOpen(true)}>
            <span className="hire-app"><MessageCircle className="h-5 w-5" fill="currentColor" /></span>
            <span><strong>Dimpy</strong>{preview}</span>
          </button>
        </div>
        <div className="hire-chat" inert={open ? undefined : ""}>
          <header>
            <img src={PORTFOLIO.hero.portraitSrc} alt="" />
            <strong>Dimpy</strong>
          </header>
          <ol>
            {messages.map((m, i) => (
              <li key={m.text} className={`${m.from === "you" ? "from-you" : "from-dimpy"} ${i < shown ? "is-shown" : ""}`}>
                <span className="bubble">{m.text}</span>
                {open && i === shown && m.from !== "you" && (
                  <span className="bubble typing" aria-hidden="true"><i /><i /><i /></span>
                )}
              </li>
            ))}
          </ol>
          <div className={`hire-replies ${done ? "is-shown" : ""}`}>
            <button type="button" onClick={onOpenContact}>Let's talk</button>
            <a href={PORTFOLIO.owner.resumeUrl} target="_blank" rel="noreferrer">See CV</a>
          </div>
        </div>
      </div>
    </section>
  );
}
