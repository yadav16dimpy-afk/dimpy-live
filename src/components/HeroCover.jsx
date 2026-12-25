import React, { useEffect, useState } from "react";
import { PORTFOLIO } from "../data/portfolioData";

export function HeaderNav({ resumeUrl }) {
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("coverHero");
      const threshold = hero ? hero.offsetHeight - 100 : 800;
      setScrolledPastHero(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolledPastHero
          ? "bg-[#f8f8f7]/60 py-3 text-[#141416] backdrop-blur-xl"
          : "bg-transparent py-4 text-[#141416]"
      }`}
    >
      <div className="mx-auto flex w-[min(1160px,calc(100%-48px))] items-center justify-between gap-4">
        <a href="#top" className="text-[15px] font-semibold tracking-tight text-[#141416]">
          {PORTFOLIO.owner.name}
          <sup className="ml-0.5 text-[10px] text-[#0F6B5C]">&reg;</sup>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          <a href="#about" className="font-mono text-[11px] tracking-[0.14em] text-zinc-600 transition hover:text-[#0F6B5C]">
            ABOUT
          </a>
          <a href="#projects" className="font-mono text-[11px] tracking-[0.14em] text-zinc-600 transition hover:text-[#0F6B5C]">
            PROJECTS
          </a>
          <a href="#experience" className="font-mono text-[11px] tracking-[0.14em] text-zinc-600 transition hover:text-[#0F6B5C]">
            EXPERIENCE
          </a>
          <a href="#contact" className="font-mono text-[11px] tracking-[0.14em] text-zinc-600 transition hover:text-[#0F6B5C]">
            CONTACT
          </a>
        </nav>

        <a
          href={resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#141416]/15 bg-[#141416]/5 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.08em] text-[#141416] transition hover:-translate-y-0.5 hover:border-transparent hover:bg-[#0F6B5C] hover:text-white"
        >
          CV &#8599;
        </a>
      </div>
    </header>
  );
}

export function HeroCover({ onOpenProject }) {
  const [foldProgress, setFoldProgress] = useState(0);
  const [isSmooth, setIsSmooth] = useState(false);
  const [manualOverride, setManualOverride] = useState(false);
  const [storyIdx, setStoryIdx] = useState(0);
  const [voiceLabel, setVoiceLabel] = useState("Say Hi");
  const [clock, setClock] = useState({ time: "15:30", date: "Monday, December 14" });

  const isUnfolded = foldProgress > 0.6;
  const isScrolling = foldProgress > 0.02;
  const activeStory = PORTFOLIO.hero.stories[storyIdx];

  useEffect(() => {
    const syncClock = () => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      const dateStr = now.toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "long"
      });
      setClock({ time: `${hh}:${mm}`, date: dateStr });
    };
    syncClock();
    const id = setInterval(syncClock, 15000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onScrollFold = () => {
      if (window.innerWidth <= 680) return;
      if (window.scrollY > 18 && manualOverride) {
        setManualOverride(false);
      }
      if (manualOverride && window.scrollY <= 18) return;
      const unfoldRange = Math.max(260, window.innerHeight * 0.52);
      const progress = Math.max(0, Math.min(1, window.scrollY / unfoldRange));
      setIsSmooth(false);
      setFoldProgress(progress);
    };
    window.addEventListener("scroll", onScrollFold, { passive: true });
    return () => window.removeEventListener("scroll", onScrollFold);
  }, [manualOverride]);

  const speakGreeting = () => {
    setVoiceLabel("Speaking...");
    if (!("speechSynthesis" in window)) {
      setTimeout(() => setVoiceLabel("Say Hi"), 1800);
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(PORTFOLIO.owner.greetingText);
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => /samantha|victoria|karen|zira|google.*female/i.test(v.name)) ||
        voices.find((v) => v.lang && v.lang.startsWith("en"));
      if (preferred) utter.voice = preferred;
      utter.pitch = 1.08;
      utter.rate = 0.98;
      const reset = () => setVoiceLabel("Say Hi");
      utter.onend = reset;
      utter.onerror = reset;
      window.speechSynthesis.speak(utter);
      setTimeout(reset, 3400);
    } catch {
      setVoiceLabel("Say Hi");
    }
  };

  const setFold = (open, triggerVoice = true) => {
    setManualOverride(open);
    setIsSmooth(true);
    setFoldProgress(open ? 1 : 0);
    if (open && triggerVoice) {
      setTimeout(speakGreeting, 380);
    } else if (!open && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  const cycleStory = (e) => {
    e.stopPropagation();
    setStoryIdx((prev) => (prev + 1) % PORTFOLIO.hero.stories.length);
  };

  return (
    <section className="band-cover hero-band" id="coverHero">
      <div className="cover-sticky-viewport">
        <div
          className={`cover-stage-wrap ${isSmooth ? "is-smooth" : ""} ${isUnfolded ? "is-open" : ""}`}
          style={{ "--fold": foldProgress.toFixed(4) }}
        >
          <div className="fold-backdrop-word" aria-hidden="true">
            <span>DIMPY</span>
            <span>YADAV</span>
          </div>

          <div
            className={`fold-device ${isSmooth ? "is-smooth" : ""} ${isUnfolded ? "is-unfolded" : ""} ${
              isScrolling ? "is-scrolling" : ""
            }`}
            id="foldDevice"
            style={{ "--fold": foldProgress.toFixed(4) }}
          >
            <div className="fold-hinge-spine" aria-hidden="true" />

            {/* Right Wing — Second Screen of Open iPhone Duo */}
            <div className="fold-inner-screen" id="foldInnerScreen">
              <div className="duo-crease-shadow duo-crease-left" aria-hidden="true" />
              <div className="iphone-status-bar duo-inner-status">
                <span className="status-carrier">{clock.time}</span>
                <span className="duo-camera-dot" aria-hidden="true" />
                <div className="status-right" aria-hidden="true">
                  <svg viewBox="0 0 16 11" width="12" height="9.5" fill="currentColor">
                    <rect x="0" y="7" width="2.6" height="4" rx="0.8" />
                    <rect x="4" y="5" width="2.6" height="6" rx="0.8" />
                    <rect x="8" y="2.5" width="2.6" height="8.5" rx="0.8" />
                    <rect x="12" y="0" width="2.6" height="11" rx="0.8" />
                  </svg>
                  <svg viewBox="0 0 16 12" width="12" height="9.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                    <path d="M1.5 4.2a10.2 10.2 0 0 1 13 0" />
                    <path d="M4.2 7a6.2 6.2 0 0 1 7.6 0" />
                    <circle cx="8" cy="10" r="1.1" fill="currentColor" stroke="none" />
                  </svg>
                  <span className="ios-battery">
                    <span />
                  </span>
                </div>
              </div>

              <div className="duo-right-body">
                <div className="duo-widget-row">
                  <button
                    type="button"
                    className="duo-bento-widget"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenProject("onboarding");
                    }}
                  >
                    <span className="widget-kicker">HR EXPERIENCE</span>
                    <strong>300+</strong>
                    <span className="widget-foot">Hires onboarded</span>
                  </button>
                  <button
                    type="button"
                    className="duo-bento-widget widget-tint"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenProject("roomly");
                    }}
                  >
                    <span className="widget-kicker">FOUNDER</span>
                    <strong>Roomly</strong>
                    <span className="widget-foot">AI room makeovers</span>
                  </button>
                </div>

                <div className="duo-intro-glass">
                  <span className="inner-kicker">INTRO</span>
                  <h2 className="inner-greeting-title">Hey, I&rsquo;m Dimpy.</h2>
                  <p className="inner-intro-line">
                    HR by profession, builder by habit.
                  </p>
                </div>

                <div className="duo-app-row">
                  <button
                    type="button"
                    className="duo-app-btn"
                    id="voiceToggleBtn"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakGreeting();
                    }}
                    title="Play voice greeting"
                  >
                    <span className="duo-app-icon icon-dark">&#128266;</span>
                    <span className="duo-app-label">{voiceLabel}</span>
                  </button>
                  <a href="#projects" className="duo-app-btn" onClick={(e) => e.stopPropagation()} title="See my projects">
                    <span className="duo-app-icon icon-emerald">&#9733;</span>
                    <span className="duo-app-label">Work</span>
                  </a>
                  <a
                    href="#about"
                    className="duo-app-btn"
                    onClick={(e) => e.stopPropagation()}
                    title="Explore Portfolio"
                  >
                    <span className="duo-app-icon icon-white">&darr;</span>
                    <span className="duo-app-label">Explore</span>
                  </a>
                  <button
                    type="button"
                    className="duo-app-btn"
                    id="foldCloseBtn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFold(false, false);
                    }}
                    title="Close iPhone Duo"
                  >
                    <span className="duo-app-icon icon-subtle">&#10005;</span>
                    <span className="duo-app-label">Fold</span>
                  </button>
                </div>
              </div>

              <div className="iphone-home-indicator duo-indicator-right" aria-hidden="true" />
            </div>

            {/* Hinged Front Cover Door */}
            <div
              className="fold-cover-door"
              id="foldCoverDoor"
              role="button"
              tabIndex={0}
              aria-label="Click to unfold portfolio phone cover"
              onClick={() => setFold(!isUnfolded, true)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFold(!isUnfolded, true);
                }
              }}
            >
              <span className="duo-titanium-rail" aria-hidden="true" />
              <span className="iphone-hw-btn hw-action" aria-hidden="true" />
              <span className="iphone-hw-btn hw-vol-up" aria-hidden="true" />
              <span className="iphone-hw-btn hw-vol-down" aria-hidden="true" />
              <span className="iphone-hw-btn hw-power" aria-hidden="true" />

              {/* Closed Front Lockscreen Face */}
              <div className="fold-cover-front">
                <div className="iphone-status-bar">
                  <span className="status-carrier">MU &middot; 5G</span>
                  <div className="iphone-dynamic-island" aria-hidden="true">
                    <span className="island-sensor" />
                    <span className="island-lens" />
                  </div>
                  <div className="status-right" aria-hidden="true">
                    <svg viewBox="0 0 16 11" width="12" height="9.5" fill="currentColor">
                      <rect x="0" y="7" width="2.6" height="4" rx="0.8" />
                      <rect x="4" y="5" width="2.6" height="6" rx="0.8" />
                      <rect x="8" y="2.5" width="2.6" height="8.5" rx="0.8" />
                      <rect x="12" y="0" width="2.6" height="11" rx="0.8" />
                    </svg>
                    <svg viewBox="0 0 16 12" width="12" height="9.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                      <path d="M1.5 4.2a10.2 10.2 0 0 1 13 0" />
                      <path d="M4.2 7a6.2 6.2 0 0 1 7.6 0" />
                      <circle cx="8" cy="10" r="1.1" fill="currentColor" stroke="none" />
                    </svg>
                    <span className="ios-battery">
                      <span />
                    </span>
                  </div>
                </div>

                <div className="lockscreen-top">
                  <div className="ios-lock-glyph" aria-hidden="true">
                    <svg viewBox="0 0 14 17" width="10" height="12" fill="currentColor">
                      <path d="M10.5 7V5a3.5 3.5 0 1 0-7 0v2H2.4A1.4 1.4 0 0 0 1 8.4v6.2A1.4 1.4 0 0 0 2.4 16h9.2a1.4 1.4 0 0 0 1.4-1.4V8.4A1.4 1.4 0 0 0 11.6 7h-1.1Zm-5.4-2a1.9 1.9 0 1 1 3.8 0v2H5.1V5Z" />
                    </svg>
                  </div>
                  <div className="lockscreen-date" id="coverDate">
                    {clock.date}
                  </div>
                  <div className="lockscreen-clock" id="coverClock">
                    {clock.time}
                  </div>
                  <div className="lockscreen-widget-pill" id="coverSubtitle">
                    {PORTFOLIO.hero.schoolPill}
                  </div>
                </div>

                <div className="lockscreen-portrait-wrap">
                  <img
                    id="coverPortraitImg"
                    src={PORTFOLIO.hero.portraitSrc}
                    alt="Dimpy Yadav Lockscreen Portrait"
                    className="lockscreen-portrait"
                  />
                </div>

                <div className="lockscreen-notifications">
                  {PORTFOLIO.hero.notifications.map((n) => (
                    <div
                      key={n.id}
                      className="lock-notif"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenProject(n.projectId);
                      }}
                    >
                      <span
                        className={`notif-badge ${
                          n.badgeTone === "emerald" ? "notif-emerald" : "notif-obsidian"
                        }`}
                        aria-hidden="true"
                      >
                        {n.iconType === "home" ? (
                          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M3 11 12 3l9 8" />
                            <path d="M5 10v10h14V10" />
                            <path d="M10 20v-6h4v6" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                            <polyline points="16 7 22 7 22 13" />
                          </svg>
                        )}
                      </span>
                      <div className="notif-body">
                        <div className="notif-inline">
                          <strong>{n.title}</strong>
                          <span className="notif-dot">&middot;</span>
                          <span className="notif-sub">{n.sub}</span>
                        </div>
                      </div>
                      <span className="notif-chevron" aria-hidden="true">
                        &rsaquo;
                      </span>
                    </div>
                  ))}
                  <a href="#why" className="lock-notif" onClick={(e) => e.stopPropagation()}>
                    <span className="notif-badge notif-emerald" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
                        <path d="M12 3C6.5 3 2 6.8 2 11.4c0 2.7 1.5 5 3.900 6.600L5 21.500l4.300-2c.9.2 1.800.3 2.700.3 5.500 0 10-3.800 10-8.400S17.500 3 12 3Z" />
                      </svg>
                    </span>
                    <div className="notif-body">
                      <div className="notif-inline">
                        <strong>Message</strong>
                        <span className="notif-dot">&middot;</span>
                        <span className="notif-sub">Why hire me?</span>
                      </div>
                    </div>
                    <span className="notif-chevron" aria-hidden="true">&rsaquo;</span>
                  </a>
                </div>

                <div className="lockscreen-bottom-bar">
                  <a
                    href={PORTFOLIO.owner.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="lock-icon-btn"
                    title="LinkedIn"
                    onClick={(e) => e.stopPropagation()}
                  >
                    in
                  </a>
                  <button
                    type="button"
                    className="lock-unfold-pill"
                    id="unfoldTriggerBtn"
                    onClick={(e) => {
                      e.stopPropagation();
                      setFold(true, true);
                    }}
                  >
                    Scroll or click to unfold
                  </button>
                  <a
                    href={PORTFOLIO.owner.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="lock-icon-btn"
                    title="1-Page CV"
                    onClick={(e) => e.stopPropagation()}
                  >
                    CV
                  </a>
                </div>
                <div className="iphone-home-indicator" aria-hidden="true" />
              </div>

              {/* Left Wing of Open iPhone Duo */}
              <div className="fold-cover-back">
                <div className="duo-crease-shadow duo-crease-right" aria-hidden="true" />
                <div className="duo-left-memory-wrap">
                  <div className="duo-memory-card" id="duoMemoryCard" onClick={cycleStory}>
                    <img
                      id="duoMemoryImg"
                      src={activeStory.src}
                      alt={activeStory.title}
                      className="duo-memory-img"
                      style={{ objectPosition: activeStory.pos }}
                    />
                    <div className="duo-memory-scrim" />
                    <div className="duo-memory-footer">
                      <div>
                        <strong id="duoMemoryTitle">{activeStory.title}</strong>
                        <span id="duoMemoryMeta">{activeStory.meta}</span>
                      </div>
                      <button
                        type="button"
                        className="duo-memory-play"
                        id="duoStoryNextBtn"
                        onClick={cycleStory}
                        title="Next Story Moment"
                      >
                        &#9654;
                      </button>
                    </div>
                  </div>
                </div>
                <div className="iphone-home-indicator duo-indicator-left" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
