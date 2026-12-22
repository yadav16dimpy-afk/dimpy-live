import React, { useRef, useState } from "react";

export function SectionHeader({ eyebrow, title }) {
  return (
    <div className="mb-12 text-center sm:mb-16">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#0F6B5C]">
        {eyebrow}
      </p>
      <h2
        className="mx-auto max-w-3xl bg-clip-text font-bold tracking-tight text-transparent"
        style={{
          fontSize: "clamp(2.4rem, 5.8vw, 4.75rem)",
          lineHeight: 1.06,
          paddingBottom: "0.16em",
          backgroundImage: "linear-gradient(180deg, #141416 0%, #3F3F46 100%)"
        }}
      >
        {title}
      </h2>
    </div>
  );
}

export function MagneticButton({
  children,
  variant = "primary",
  href,
  download,
  target,
  rel,
  onClick,
  type = "button",
  className = ""
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    setOffset({ x: dx, y: dy });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const baseStyles =
    variant === "primary"
      ? "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(15,107,92,0.25),inset_0_1px_0_rgba(255,255,255,0.22)] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
      : "inline-flex items-center justify-center gap-2 rounded-full border border-[#141416]/25 bg-white px-7 py-3.5 text-sm font-semibold text-[#141416] transition-all duration-200 hover:scale-[1.02] hover:border-[#0F6B5C] hover:text-[#0F6B5C] active:scale-[0.98]";

  const primaryBg =
    variant === "primary"
      ? { backgroundImage: "linear-gradient(135deg, #0F6B5C 0%, #094D42 100%)" }
      : {};

  const style = {
    ...primaryBg,
    transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`
  };

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        download={download}
        target={target}
        rel={rel}
        onClick={onClick}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        className={`${baseStyles} ${className}`}
        style={style}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={`${baseStyles} ${className}`}
      style={style}
    >
      {children}
    </button>
  );
}
