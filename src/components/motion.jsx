import React, { useEffect, useRef, useState } from "react";

export const prefersReducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

// True once the element has scrolled into view (and stays true).
export function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        // Several updates can arrive together after a jump, so check them all.
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, inView];
}

export function Reveal({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView(0.12);
  return (
    <div ref={ref} className={`reveal ${inView ? "is-in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

// Section title whose words rise into place one after another.
export function Title({ children, className = "" }) {
  const [ref, inView] = useInView(0.3);
  return (
    <h2 ref={ref} className={`rise-title ${inView ? "is-in" : ""} ${className}`} aria-label={children}>
      {children.split(" ").map((word, i) => (
        <span className="rise-mask" key={i} aria-hidden="true">
          <span style={{ transitionDelay: `${i * 70}ms` }}>{word}</span>
        </span>
      ))}
    </h2>
  );
}

// Counts up to values such as "₹1.3L", "300+" or "71.8%".
export function CountUp({ value }) {
  const [ref, inView] = useInView(0.5);
  const [, prefix, digits, suffix] = value.match(/^(\D*)([\d.]+)(.*)$/);
  const decimals = (digits.split(".")[1] || "").length;
  const [shown, setShown] = useState("0");

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setShown(digits);
      return;
    }
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / 1300);
      const eased = 1 - Math.pow(1 - t, 4);
      setShown(t === 1 ? digits : (Number(digits) * eased).toFixed(decimals));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, digits, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{prefix}{shown}{suffix}</span>
    </span>
  );
}

export function ScrollProgress() {
  const ref = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div ref={ref} className="scroll-progress" aria-hidden="true" />;
}
