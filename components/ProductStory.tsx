"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";

// ─── Shared hook ──────────────────────────────────────────────────────────────

function useInView(rootMargin = "-10%") {
  const ref  = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { rootMargin }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [rootMargin]);
  return [ref, inView] as const;
}

// ─── Shared primitives ────────────────────────────────────────────────────────

function Kicker({ label, color }: { label: string; color: string }) {
  return (
    <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4" style={{ color }}>
      {label}
    </p>
  );
}

function SectionDivider() {
  return (
    <div style={{
      height: 1,
      background: "linear-gradient(to right, transparent, rgba(14,27,42,0.08), transparent)",
    }} />
  );
}

// ─── Pill ghost CTA button ─────────────────────────────────────────────────────

function GhostBtn({ href, color, children }: { href: string; color: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-quicksand font-bold text-sm transition-all duration-200 hover:-translate-y-0.5"
      style={{
        background: `${color}0e`,
        color,
        border: `1px solid ${color}28`,
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.background = `${color}18`;
        (e.currentTarget as HTMLAnchorElement).style.borderColor = `${color}45`;
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = `0 0 16px ${color}18`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.background = `${color}0e`;
        (e.currentTarget as HTMLAnchorElement).style.borderColor = `${color}28`;
        (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
      }}
    >
      {children}
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
      </svg>
    </Link>
  );
}

// ─── Glass card helper (light) ────────────────────────────────────────────────

const glassCard: React.CSSProperties = {
  background: "rgba(255,255,255,0.9)",
  border: "1px solid rgba(14,27,42,0.07)",
  backdropFilter: "blur(20px)",
  WebkitBackdropFilter: "blur(20px)",
  boxShadow: "0 2px 8px rgba(0,0,50,0.04), 0 8px 32px rgba(0,0,50,0.06), inset 0 1px 0 rgba(255,255,255,0.95)",
};

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 1 — COMMUNICATION
// ─────────────────────────────────────────────────────────────────────────────

const MESSAGES = [
  {
    id: 0, side: "left" as const,
    name: "Ms. Rivera", role: "3rd Grade Teacher",
    text: "Reminder: permission slips are due this Friday. Please sign and return!",
    time: "2:14 PM", color: "#0891b2", delay: 200,
  },
  {
    id: 1, side: "right" as const,
    name: "You", role: "Parent",
    text: "Thanks for the reminder! Will send it in tomorrow morning.",
    time: "2:15 PM", color: "#16a34a", delay: 900,
  },
  {
    id: 2, side: "badge" as const,
    name: "Bloomz", role: "Translation",
    text: "Auto-translated to Spanish, French, Mandarin + 5 more",
    time: "", color: "#16a34a", delay: 1500,
  },
  {
    id: 3, side: "left" as const,
    name: "Principal Lee", role: "School Admin",
    text: "Early release this Friday at 1:30 PM — have a wonderful weekend, everyone!",
    time: "2:17 PM", color: "#0891b2", delay: 2200,
  },
  {
    id: 4, side: "ai" as const,
    name: "Bliss AI", role: "Summary",
    text: "3 messages · 1 event reminder · 94% of families reached",
    time: "", color: "#16a34a", delay: 2900,
  },
];

function ChatWindow({ inView }: { inView: boolean }) {
  const [visible, setVisible] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (!inView) return;
    const timers = MESSAGES.map((m) =>
      setTimeout(() => setVisible((prev) => new Set([...prev, m.id])), m.delay)
    );
    return () => timers.forEach(clearTimeout);
  }, [inView]);

  return (
    <div className="rounded-3xl overflow-hidden" style={glassCard}>
      {/* App header */}
      <div
        className="px-5 py-4 flex items-center justify-between"
        style={{ borderBottom: "1px solid rgba(14,27,42,0.06)", background: "rgba(14,27,42,0.02)" }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: "#44bee1" }}
          >
            <span className="font-quicksand font-black text-sm leading-none" style={{ color: "#ffffff" }}>b</span>
          </div>
          <div>
            <p className="font-quicksand font-bold text-sm leading-tight" style={{ color: "#0d1929" }}>Inbox</p>
            <p className="text-xs" style={{ color: "rgba(13,25,41,0.38)" }}>Riverside Elementary</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#16a34a" }} />
            <span className="text-xs font-bold" style={{ color: "#16a34a" }}>Live</span>
          </div>
          <div
            className="px-2 py-0.5 rounded-full text-xs font-bold ml-2"
            style={{ background: "rgba(8,145,178,0.1)", color: "#0891b2", border: "1px solid rgba(8,145,178,0.18)" }}
          >
            3 new
          </div>
        </div>
      </div>

      {/* Message stream */}
      <div className="p-5 space-y-3" style={{ minHeight: 340 }}>
        {MESSAGES.map((m) => (
          <div
            key={m.id}
            style={{
              opacity: visible.has(m.id) ? 1 : 0,
              transform: visible.has(m.id) ? "translateY(0) scale(1)" : "translateY(10px) scale(0.98)",
              transition: "opacity 0.45s ease, transform 0.45s ease",
            }}
          >
            {m.side === "badge" && (
              <div className="flex justify-center my-1">
                <div
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
                  style={{ background: "rgba(22,163,74,0.08)", border: "1px solid rgba(22,163,74,0.2)", color: "#16a34a" }}
                >
                  <svg className="w-3 h-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3" />
                  </svg>
                  {m.text}
                </div>
              </div>
            )}
            {m.side === "ai" && (
              <div
                className="rounded-2xl p-3 mt-1"
                style={{ background: "rgba(22,163,74,0.06)", border: "1px solid rgba(22,163,74,0.15)" }}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="#16a34a" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
                  </svg>
                  <span className="text-xs font-bold" style={{ color: "#16a34a" }}>Bliss AI · Inbox Summary</span>
                </div>
                <p className="text-xs font-montserrat leading-relaxed" style={{ color: "rgba(13,25,41,0.55)" }}>{m.text}</p>
              </div>
            )}
            {(m.side === "left" || m.side === "right") && (
              <div className={`flex ${m.side === "right" ? "justify-end" : "justify-start"}`}>
                <div style={{ maxWidth: "82%" }}>
                  <div className={`flex items-center gap-1.5 mb-1.5 ${m.side === "right" ? "justify-end" : ""}`}>
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: `${m.color}15`, fontSize: 8, fontWeight: 900, color: m.color }}
                    >
                      {m.name[0]}
                    </div>
                    <span className="text-xs font-semibold" style={{ color: "rgba(13,25,41,0.45)" }}>{m.name}</span>
                    <span className="text-xs" style={{ color: "rgba(13,25,41,0.28)" }}>{m.time}</span>
                  </div>
                  <div
                    className="px-4 py-3"
                    style={{
                      background: m.side === "right" ? "rgba(22,163,74,0.07)" : "rgba(8,145,178,0.07)",
                      border: `1px solid ${m.color}18`,
                      borderRadius: m.side === "right" ? "18px 6px 18px 18px" : "6px 18px 18px 18px",
                    }}
                  >
                    <p className="text-sm font-montserrat leading-relaxed" style={{ color: "rgba(13,25,41,0.82)" }}>{m.text}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input bar */}
      <div className="px-5 py-4" style={{ borderTop: "1px solid rgba(14,27,42,0.05)" }}>
        <div
          className="flex items-center gap-3 px-4 py-2.5 rounded-2xl"
          style={{ background: "rgba(14,27,42,0.03)", border: "1px solid rgba(14,27,42,0.07)" }}
        >
          <span className="text-xs flex-1" style={{ color: "rgba(13,25,41,0.28)" }}>Type a message…</span>
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #4be39a, #7ceeff)" }}
          >
            <svg className="w-3 h-3" fill="#0d1929" viewBox="0 0 24 24">
              <path d="M3.478 2.405a.75.75 0 0 0-.926.94l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.405z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CommunicationSection() {
  const [ref, inView] = useInView();
  const CYAN_TEXT = "#0369a1";

  return (
    <section
      ref={ref}
      className="relative px-6 md:px-12 lg:px-20 overflow-hidden"
      style={{
        minHeight: "100vh",
        background: "#ffffff",
        display: "flex",
        alignItems: "center",
        paddingTop: "7rem",
        paddingBottom: "7rem",
      }}
    >
      {/* Ambient glow */}
      <div className="absolute pointer-events-none blur-3xl rounded-full"
        style={{ width: 520, height: 520, right: "-6%", top: "15%", opacity: 0.07,
          background: "radial-gradient(circle, #7ceeff, transparent 65%)" }} />
      <div className="absolute pointer-events-none blur-3xl rounded-full"
        style={{ width: 300, height: 300, left: "5%", bottom: "10%", opacity: 0.06,
          background: "radial-gradient(circle, #4be39a, transparent 65%)" }} />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Text */}
        <div style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateX(0)" : "translateX(-28px)",
          transition: "opacity 0.8s cubic-bezier(0.25,0.46,0.45,0.94), transform 0.8s cubic-bezier(0.25,0.46,0.45,0.94)",
        }}>
          <Kicker label="Communication" color={CYAN_TEXT} />
          <h2
            className="font-quicksand font-black leading-[1.06] mb-5"
            style={{ fontSize: "clamp(2.2rem, 4vw, 3.4rem)", color: "#0d1929", letterSpacing: "-0.025em" }}
          >
            Communication that
            <br />
            <span style={{
              background: "linear-gradient(120deg, #0369a1 0%, #0891b2 50%, #0369a1 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "shimmer 5s linear infinite",
              display: "inline-block",
            }}>
              actually connects.
            </span>
          </h2>
          <p className="text-base leading-relaxed mb-10 font-montserrat" style={{ maxWidth: 440, color: "rgba(13,25,41,0.52)" }}>
            One smart inbox for every teacher, every admin, every announcement — translated instantly into every family&apos;s language.
          </p>

          <div className="space-y-5 mb-10">
            {[
              { icon: "M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 0 1 .778-.332 48.294 48.294 0 0 0 5.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z",
                title: "Unified Inbox",            desc: "Every message, from every teacher and admin, in a single feed." },
              { icon: "M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3",
                title: "250+ Language Translation", desc: "Real-time immersive translation — no extra app required." },
              { icon: "M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3",
                title: "SMS, App & Web",            desc: "Families on any device — even feature phones via SMS fallback." },
            ].map((f, i) => (
              <div
                key={f.title}
                className="flex items-start gap-4"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateX(0)" : "translateX(-16px)",
                  transition: `opacity 0.6s ease ${200 + i * 130}ms, transform 0.6s ease ${200 + i * 130}ms`,
                }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(8,145,178,0.09)", border: "1px solid rgba(8,145,178,0.18)" }}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="#0891b2" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={f.icon} />
                  </svg>
                </div>
                <div>
                  <p className="font-quicksand font-bold text-sm mb-0.5" style={{ color: "#0d1929" }}>{f.title}</p>
                  <p className="text-sm font-montserrat leading-relaxed" style={{ color: "rgba(13,25,41,0.48)" }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <GhostBtn href="/solutions/schools" color={CYAN_TEXT}>Explore Communication</GhostBtn>
        </div>

        {/* Chat window */}
        <div style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateX(0)" : "translateX(28px)",
          transition: "opacity 0.9s cubic-bezier(0.25,0.46,0.45,0.94) 150ms, transform 0.9s cubic-bezier(0.25,0.46,0.45,0.94) 150ms",
        }}>
          <ChatWindow inView={inView} />
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 2 — ENGAGEMENT
// ─────────────────────────────────────────────────────────────────────────────

const UPCOMING_EVENTS = [
  { name: "Science Fair",  date: "Nov 15",  slots: 10, filled: 8,  color: "#0891b2" },
  { name: "Parent Conf.",  date: "Nov 4–6", slots: 12, filled: 11, color: "#16a34a" },
  { name: "Book Fair",     date: "Dec 2",   slots: 6,  filled: 3,  color: "#dc2626" },
];

function VolunteerSlots({ total, filled, color }: { total: number; filled: number; color: string }) {
  return (
    <div className="flex gap-1.5 flex-wrap">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className="w-7 h-7 rounded-lg transition-all duration-300"
          style={{
            background: i < filled ? `${color}20` : "rgba(14,27,42,0.04)",
            border: `1px solid ${i < filled ? color + "35" : "rgba(14,27,42,0.1)"}`,
            transitionDelay: `${i * 80}ms`,
          }}
        />
      ))}
    </div>
  );
}

export function EngagementSection() {
  const [ref, inView]         = useInView();
  const [slots, setSlots]     = useState(0);
  const [rsvp, setRsvp]       = useState(0);
  const [cardsIn, setCardsIn] = useState(false);
  const GREEN = "#16a34a";
  const GREEN_TEXT = "#16a34a";

  useEffect(() => {
    if (!inView) return;
    const t0 = setTimeout(() => {
      const start = performance.now();
      const dur   = 2200;
      const tick  = (now: number) => {
        const p = Math.min((now - start) / dur, 1);
        const e = 1 - Math.pow(1 - p, 3);
        setRsvp(Math.round(e * 142));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, 400);
    const t1 = setTimeout(() => {
      let n = 0;
      const iv = setInterval(() => {
        n++;
        setSlots(n);
        if (n >= 8) clearInterval(iv);
      }, 280);
      return () => clearInterval(iv);
    }, 600);
    const t2 = setTimeout(() => setCardsIn(true), 900);
    return () => [t0, t1, t2].forEach(clearTimeout);
  }, [inView]);

  return (
    <section
      ref={ref}
      className="relative px-6 md:px-12 lg:px-20 overflow-hidden"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #f5f9ff 0%, #f0f6ff 60%, #f5f9ff 100%)",
        display: "flex",
        alignItems: "center",
        paddingTop: "7rem",
        paddingBottom: "7rem",
      }}
    >
      <div className="absolute pointer-events-none blur-3xl rounded-full"
        style={{ width: 500, height: 500, left: "30%", top: "20%", opacity: 0.06,
          background: "radial-gradient(circle, #4be39a, transparent 65%)" }} />

      <div className="max-w-6xl mx-auto w-full">
        {/* Headline */}
        <div
          className="text-center mb-16"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
          <Kicker label="Engagement" color={GREEN_TEXT} />
          <h2
            className="font-quicksand font-black leading-[1.06]"
            style={{ fontSize: "clamp(2.2rem, 4vw, 3.4rem)", color: "#0d1929", letterSpacing: "-0.025em" }}
          >
            Engagement that
            <br />
            <span style={{
              background: "linear-gradient(120deg, #16a34a 0%, #4ade80 50%, #16a34a 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "shimmer 5s linear infinite",
              display: "inline-block",
            }}>
              spreads naturally.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left: Main event card */}
          <div style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "scale(1)" : "scale(0.94)",
            transition: "opacity 0.8s ease 100ms, transform 0.8s ease 100ms",
          }}>
            <div className="relative flex items-center justify-center" style={{ minHeight: 360 }}>
              {/* Ripple rings */}
              {[0, 0.9, 1.8].map((delay, i) => (
                <div
                  key={i}
                  className="absolute rounded-full pointer-events-none"
                  style={{
                    top: "50%", left: "50%",
                    width: 320, height: 320,
                    border: `1px solid rgba(22,163,74,${0.2 - i * 0.06})`,
                    animation: inView ? `rippleOut 3s ease-out ${delay}s infinite` : "none",
                  }}
                />
              ))}

              {/* Event card */}
              <div
                className="relative w-full rounded-3xl p-7 z-10"
                style={{
                  background: "#ffffff",
                  border: "1px solid rgba(22,163,74,0.15)",
                  boxShadow: "0 8px 40px rgba(0,0,60,0.08), 0 0 0 1px rgba(22,163,74,0.08)",
                }}
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: GREEN }} />
                      <span className="text-xs font-bold uppercase tracking-wider" style={{ color: GREEN_TEXT }}>Fall Festival</span>
                    </div>
                    <h3 className="font-quicksand font-black text-xl leading-tight" style={{ color: "#0d1929" }}>Annual Fall Festival</h3>
                    <p className="text-sm mt-1 font-montserrat" style={{ color: "rgba(13,25,41,0.42)" }}>October 18 · 5:00 PM – 8:00 PM</p>
                  </div>
                  <div
                    className="px-3 py-1.5 rounded-xl text-xs font-bold"
                    style={{ background: "rgba(22,163,74,0.1)", color: GREEN_TEXT, border: "1px solid rgba(22,163,74,0.2)" }}
                  >
                    Open
                  </div>
                </div>

                {/* RSVP counter */}
                <div
                  className="flex items-center justify-between mb-5 p-4 rounded-2xl"
                  style={{ background: "rgba(22,163,74,0.06)", border: "1px solid rgba(22,163,74,0.12)" }}
                >
                  <span className="text-sm font-montserrat" style={{ color: "rgba(13,25,41,0.52)" }}>RSVPs confirmed</span>
                  <span
                    className="font-quicksand font-black text-3xl"
                    style={{ color: GREEN_TEXT, fontVariantNumeric: "tabular-nums" }}
                  >
                    {rsvp}
                  </span>
                </div>

                {/* Volunteer slots */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "rgba(13,25,41,0.4)" }}>Volunteer Slots</span>
                    <span className="text-xs font-bold" style={{ color: GREEN_TEXT }}>{slots}/8 filled</span>
                  </div>
                  <VolunteerSlots total={8} filled={slots} color={GREEN} />
                </div>

                {/* Sent badge */}
                <div
                  className="mt-5 flex items-center gap-2 px-3 py-2 rounded-xl"
                  style={{ background: "rgba(8,145,178,0.06)", border: "1px solid rgba(8,145,178,0.12)" }}
                >
                  <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="#0891b2" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                  </svg>
                  <p className="text-xs" style={{ color: "#0891b2" }}>Sent to 684 families · 3 language versions</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Events + features */}
          <div className="space-y-5">
            <div className="space-y-3">
              {UPCOMING_EVENTS.map((ev, i) => (
                <div
                  key={ev.name}
                  className="rounded-2xl p-4 flex items-center justify-between"
                  style={{
                    background: "#ffffff",
                    border: `1px solid ${ev.color}18`,
                    boxShadow: "0 2px 8px rgba(0,0,50,0.04)",
                    opacity: cardsIn ? 1 : 0,
                    transform: cardsIn ? "translateX(0)" : "translateX(20px)",
                    transition: `opacity 0.5s cubic-bezier(0.25,0.46,0.45,0.94) ${i * 120}ms, transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94) ${i * 120}ms`,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ background: ev.color }} />
                    <span className="font-quicksand font-bold text-sm" style={{ color: "#0d1929" }}>{ev.name}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs" style={{ color: "rgba(13,25,41,0.38)" }}>{ev.date}</span>
                    <div className="text-right">
                      <div className="flex gap-0.5">
                        {Array.from({ length: ev.slots }).map((_, j) => (
                          <div key={j} className="h-1.5 rounded-full" style={{
                            width: 5,
                            background: j < ev.filled ? ev.color : "rgba(14,27,42,0.1)",
                          }} />
                        ))}
                      </div>
                      <p className="text-xs mt-1 font-bold" style={{ color: ev.color }}>{ev.filled}/{ev.slots}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="space-y-4 pt-4"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.8s ease 400ms, transform 0.8s ease 400ms",
              }}
            >
              {[
                { label: "Event Scheduling & RSVPs",     desc: "Parents book conferences in their language — reminders sent automatically." },
                { label: "PBIS & SEL Behavior Tracking", desc: "Award points, share progress, and turn behavior goals into family conversations." },
                { label: "Student Portfolio Sharing",    desc: "Teachers snap a photo, parents see it instantly. Reactions and comments included." },
              ].map((f) => (
                <div key={f.label} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: GREEN }} />
                  <div>
                    <p className="font-quicksand font-bold text-sm mb-0.5" style={{ color: "#0d1929" }}>{f.label}</p>
                    <p className="text-xs font-montserrat leading-relaxed" style={{ color: "rgba(13,25,41,0.48)" }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <GhostBtn href="/solutions/districts" color={GREEN_TEXT}>Explore Engagement Tools</GhostBtn>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 3 — AI ASSISTANT
// ─────────────────────────────────────────────────────────────────────────────

const USER_PROMPT = "Write a friendly update about the science fair on November 15th.";
const AI_RESPONSE = "Hi families! We're thrilled to announce our annual Science Fair is this Thursday, November 15th at 3 PM in the gym. Students have poured so much creativity into their projects — from coding robots to exploring ecosystems. We can't wait for you to see their work. Come cheer them on!";

const CAPABILITIES = [
  { label: "Draft Messages",      color: "#dc2626" },
  { label: "Build Newsletters",   color: "#0891b2" },
  { label: "Translate & Localize",color: "#16a34a" },
  { label: "Summarize Inbox",     color: "#16a34a" },
  { label: "Simplify Language",   color: "#dc2626" },
  { label: "Schedule Alerts",     color: "#0891b2" },
];

function AICard({ inView }: { inView: boolean }) {
  const [userTyped,  setUserTyped]  = useState("");
  const [thinking,   setThinking]   = useState(false);
  const [aiTyped,    setAiTyped]    = useState("");
  const [chipsIn,    setChipsIn]    = useState(false);
  const [timeSaved,  setTimeSaved]  = useState(false);

  useEffect(() => {
    if (!inView) return;
    let ui = 0;
    const userIv = setInterval(() => {
      ui++;
      setUserTyped(USER_PROMPT.slice(0, ui));
      if (ui >= USER_PROMPT.length) {
        clearInterval(userIv);
        setTimeout(() => {
          setThinking(true);
          setTimeout(() => {
            setThinking(false);
            let ai = 0;
            const aiIv = setInterval(() => {
              ai++;
              setAiTyped(AI_RESPONSE.slice(0, ai));
              if (ai >= AI_RESPONSE.length) {
                clearInterval(aiIv);
                setTimeout(() => setChipsIn(true), 300);
                setTimeout(() => setTimeSaved(true), 700);
              }
            }, 14);
          }, 900);
        }, 200);
      }
    }, 28);
    return () => clearInterval(userIv);
  }, [inView]);

  // The AI card stays dark — it represents a software interface
  return (
    <div
      className="relative rounded-3xl p-[1px]"
      style={{
        background: inView
          ? "linear-gradient(135deg, rgba(220,38,38,0.35) 0%, rgba(8,145,178,0.12) 100%)"
          : "transparent",
        animation: inView ? "aiGlow 4s ease-in-out infinite" : "none",
      }}
    >
      <div
        className="rounded-[22px] p-7"
        style={{ background: "rgba(10,16,28,0.97)", backdropFilter: "blur(24px)" }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(220,38,38,0.16)", border: "1px solid rgba(220,38,38,0.28)" }}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="#ff6b6b" strokeWidth={1.7}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
            </svg>
          </div>
          <div>
            <p className="text-white font-quicksand font-black text-base">Bliss AI</p>
            <p className="text-xs font-montserrat" style={{ color: "rgba(255,255,255,0.38)" }}>Bloomz AI Assistant for Educators</p>
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#4be39a", animation: "pulseDot 2s infinite" }} />
            <span className="text-xs font-bold" style={{ color: "#4be39a" }}>Active</span>
          </div>
        </div>

        {/* User prompt */}
        <div className="mb-4">
          <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.28)" }}>Your prompt</p>
          <div className="p-4 rounded-2xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
            <p className="text-sm font-montserrat italic leading-relaxed" style={{ color: "rgba(255,255,255,0.68)" }}>
              {userTyped || " "}
              {userTyped.length > 0 && userTyped.length < USER_PROMPT.length && (
                <span className="inline-block w-0.5 h-4 ml-0.5 align-text-bottom"
                  style={{ background: "#7ceeff", animation: "blink 1s step-end infinite" }} />
              )}
            </p>
          </div>
        </div>

        {/* Thinking dots */}
        {thinking && (
          <div className="flex items-center gap-2 mb-4 px-4">
            <span className="text-xs" style={{ color: "rgba(255,255,255,0.28)" }}>Bliss AI is writing</span>
            <div className="flex gap-1">
              {[0, 0.2, 0.4].map((d, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full" style={{ background: "#ff6b6b", animation: `typingDot 1s ease-in-out ${d}s infinite` }} />
              ))}
            </div>
          </div>
        )}

        {/* AI response */}
        {aiTyped.length > 0 && (
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "rgba(255,255,255,0.28)" }}>Bliss AI writes</p>
            <div className="p-4 rounded-2xl" style={{ background: "rgba(255,107,107,0.07)", border: "1px solid rgba(255,107,107,0.16)" }}>
              <p className="text-sm font-montserrat leading-relaxed" style={{ color: "rgba(255,255,255,0.78)" }}>
                {aiTyped}
                {aiTyped.length < AI_RESPONSE.length && (
                  <span className="inline-block w-0.5 h-4 ml-0.5 align-text-bottom" style={{ background: "#ff6b6b", animation: "blink 1s step-end infinite" }} />
                )}
              </p>
            </div>
          </div>
        )}

        {/* Time saved */}
        {timeSaved && (
          <div
            className="flex items-center justify-between p-3 rounded-xl mb-5"
            style={{ background: "rgba(75,227,154,0.08)", border: "1px solid rgba(75,227,154,0.18)", animation: "slideUp 0.4s ease" }}
          >
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="#4be39a" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              <span className="text-xs font-bold" style={{ color: "#4be39a" }}>Time saved this week</span>
            </div>
            <span className="font-quicksand font-black text-xl" style={{ color: "#4be39a" }}>1.3 hrs</span>
          </div>
        )}

        {/* Capability chips */}
        {chipsIn && (
          <div className="flex flex-wrap gap-2">
            {CAPABILITIES.map((c, i) => (
              <span
                key={c.label}
                className="px-3 py-1.5 rounded-full text-xs font-bold"
                style={{
                  background: `${c.color}15`,
                  color: c.color,
                  border: `1px solid ${c.color}28`,
                  animation: `slideUp 0.4s ease ${i * 60}ms both`,
                }}
              >
                {c.label}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function AISection() {
  const [ref, inView] = useInView();
  const CORAL_TEXT = "#dc2626";

  return (
    <section
      ref={ref}
      className="relative px-6 md:px-12 lg:px-20 overflow-hidden"
      style={{
        minHeight: "100vh",
        background: "#ffffff",
        display: "flex",
        alignItems: "center",
        paddingTop: "7rem",
        paddingBottom: "7rem",
      }}
    >
      <div className="absolute pointer-events-none blur-3xl rounded-full"
        style={{ width: 500, height: 500, left: "40%", top: "20%", opacity: 0.06,
          background: "radial-gradient(circle, #ff6b6b, transparent 65%)" }} />
      <div className="absolute pointer-events-none blur-3xl rounded-full"
        style={{ width: 300, height: 300, right: "10%", bottom: "15%", opacity: 0.05,
          background: "radial-gradient(circle, #7ceeff, transparent 65%)" }} />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* AI Card */}
        <div style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(28px)",
          transition: "opacity 0.8s ease, transform 0.8s ease",
        }}>
          <AICard inView={inView} />
        </div>

        {/* Text */}
        <div style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "translateX(0)" : "translateX(28px)",
          transition: "opacity 0.8s ease 150ms, transform 0.8s ease 150ms",
        }}>
          <Kicker label="AI Assistant" color={CORAL_TEXT} />
          <h2
            className="font-quicksand font-black leading-[1.06] mb-5"
            style={{ fontSize: "clamp(2.2rem, 4vw, 3.4rem)", color: "#0d1929", letterSpacing: "-0.025em" }}
          >
            AI designed
            <br />
            <span style={{
              background: "linear-gradient(120deg, #dc2626 0%, #ff6b6b 50%, #dc2626 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "shimmer 5s linear infinite",
              display: "inline-block",
            }}>
              for educators.
            </span>
          </h2>
          <p className="text-base leading-relaxed mb-10 font-montserrat" style={{ maxWidth: 440, color: "rgba(13,25,41,0.52)" }}>
            Bliss AI understands the language of schools. It drafts, translates, simplifies, and schedules — so teachers spend less time writing and more time teaching.
          </p>

          <div className="space-y-5 mb-10">
            {[
              { stat: "1.2 hrs", label: "Saved per teacher, per week" },
              { stat: "30 sec",  label: "To create a full newsletter with Bliss AI" },
              { stat: "250+",    label: "Languages auto-translated on every message" },
            ].map((s, i) => (
              <div
                key={s.label}
                className="flex items-center gap-4"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateX(0)" : "translateX(16px)",
                  transition: `opacity 0.6s ease ${300 + i * 120}ms, transform 0.6s ease ${300 + i * 120}ms`,
                }}
              >
                <div className="text-right flex-shrink-0 w-16">
                  <span className="font-quicksand font-black text-xl" style={{ color: CORAL_TEXT }}>
                    {s.stat}
                  </span>
                </div>
                <div className="w-px h-8 opacity-20" style={{ background: CORAL_TEXT }} />
                <p className="text-sm font-montserrat leading-relaxed" style={{ color: "rgba(13,25,41,0.52)" }}>{s.label}</p>
              </div>
            ))}
          </div>

          <GhostBtn href="/features/bliss-ai" color={CORAL_TEXT}>Explore Bliss AI</GhostBtn>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION 4 — DISTRICT ANALYTICS
// ─────────────────────────────────────────────────────────────────────────────

const HEATMAP_DATA = [
  [0.18, 0.62, 0.48, 0.91, 0.36, 0.09, 0.04],
  [0.45, 0.78, 0.61, 0.94, 0.44, 0.14, 0.07],
  [0.62, 0.85, 0.72, 0.96, 0.55, 0.19, 0.09],
  [0.74, 0.92, 0.84, 0.98, 0.67, 0.23, 0.11],
  [0.82, 0.95, 0.89, 0.99, 0.74, 0.27, 0.14],
];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const SCHOOLS = [
  { name: "Lincoln Elementary",  eng: 94, msgs: 342, color: "#0891b2" },
  { name: "Roosevelt Middle",    eng: 87, msgs: 218, color: "#16a34a" },
  { name: "Washington High",     eng: 91, msgs: 287, color: "#16a34a" },
  { name: "Jefferson K–8",       eng: 78, msgs: 196, color: "#0891b2" },
];

const BAR_DATA   = [52, 68, 61, 82, 74, 47, 38, 79, 85, 92, 88, 96];
const BAR_MONTHS = ["Aug","Sep","Oct","Nov","Dec","Jan","Feb","Mar","Apr","May","Jun","Jul"];

function heatColor(val: number) {
  if (val < 0.25) return `rgba(22,163,74,${0.05 + val * 0.2})`;
  if (val < 0.55) return `rgba(22,163,74,${0.14 + val * 0.3})`;
  if (val < 0.8)  return `rgba(22,163,74,${0.36 + val * 0.2})`;
  return `rgba(22,163,74,0.75)`;
}

export function AnalyticsSection() {
  const [ref, inView]         = useInView();
  const [barsReady, setBars]  = useState(false);
  const [cellCount, setCells] = useState(0);
  const [schoolsIn, setSchoolsIn] = useState(false);
  const [insightsIn, setInsights] = useState(false);
  const totalCells = HEATMAP_DATA.flat().length;
  const GREEN      = "#16a34a";
  const CYAN_TEXT  = "#0369a1";

  useEffect(() => {
    if (!inView) return;
    const t0 = setTimeout(() => setBars(true),       200);
    const t1 = setTimeout(() => setSchoolsIn(true),  300);
    const t2 = setTimeout(() => {
      let n = 0;
      const iv = setInterval(() => {
        n++;
        setCells(n);
        if (n >= totalCells) clearInterval(iv);
      }, 38);
      return () => clearInterval(iv);
    }, 700);
    const t3 = setTimeout(() => setInsights(true), 2000);
    return () => [t0, t1, t2, t3].forEach(clearTimeout);
  }, [inView, totalCells]);

  const lightGlassCard: React.CSSProperties = {
    background: "#ffffff",
    border: "1px solid rgba(14,27,42,0.07)",
    boxShadow: "0 2px 8px rgba(0,0,50,0.04), 0 8px 32px rgba(0,0,50,0.05)",
  };

  return (
    <section
      ref={ref}
      className="relative px-6 md:px-12 lg:px-20 overflow-hidden"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(180deg, #f5f9ff 0%, #ffffff 100%)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingTop: "7rem",
        paddingBottom: "7rem",
      }}
    >
      <div className="absolute pointer-events-none blur-3xl rounded-full"
        style={{ width: 600, height: 400, left: "20%", bottom: "10%", opacity: 0.07,
          background: "radial-gradient(ellipse, #4be39a, transparent 65%)" }} />

      <div className="max-w-7xl mx-auto w-full">
        {/* Headline */}
        <div
          className="mb-14"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.8s ease, transform 0.8s ease",
          }}
        >
          <Kicker label="District Analytics" color={GREEN} />
          <h2
            className="font-quicksand font-black leading-[1.06] max-w-3xl"
            style={{ fontSize: "clamp(2.2rem, 4vw, 3.4rem)", color: "#0d1929", letterSpacing: "-0.025em" }}
          >
            From one classroom
            <br />
            <span style={{
              background: "linear-gradient(120deg, #16a34a 0%, #4ade80 50%, #16a34a 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "shimmer 5s linear infinite",
              display: "inline-block",
            }}>
              to an entire district.
            </span>
          </h2>
          <p className="text-base leading-relaxed mt-4 font-montserrat max-w-xl" style={{ color: "rgba(13,25,41,0.48)" }}>
            Live visibility across every school. Automated reports for district leadership. Powered by real engagement data.
          </p>
        </div>

        {/* Dashboard grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">

          {/* School list */}
          <div
            className="lg:col-span-1 rounded-3xl p-6"
            style={{
              ...lightGlassCard,
              opacity: inView ? 1 : 0,
              transform: inView ? "translateX(0)" : "translateX(-20px)",
              transition: "opacity 0.7s ease 100ms, transform 0.7s ease 100ms",
            }}
          >
            <div className="flex items-center justify-between mb-5">
              <p className="font-quicksand font-bold text-sm" style={{ color: "#0d1929" }}>School Engagement</p>
              <div className="px-2 py-1 rounded-lg text-xs font-bold"
                style={{ background: "rgba(22,163,74,0.1)", color: GREEN, border: "1px solid rgba(22,163,74,0.18)" }}>
                Live
              </div>
            </div>
            <div className="space-y-4">
              {SCHOOLS.map((s, i) => (
                <div
                  key={s.name}
                  style={{
                    opacity: schoolsIn ? 1 : 0,
                    transform: schoolsIn ? "translateX(0)" : "translateX(-12px)",
                    transition: `opacity 0.5s ease ${i * 100}ms, transform 0.5s ease ${i * 100}ms`,
                  }}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold truncate mr-2" style={{ color: "rgba(13,25,41,0.62)" }}>{s.name}</span>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs" style={{ color: "rgba(13,25,41,0.32)" }}>{s.msgs}</span>
                      <span className="font-quicksand font-bold text-xs" style={{ color: s.color }}>{s.eng}%</span>
                    </div>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background: "rgba(14,27,42,0.06)" }}>
                    <div
                      className="h-full rounded-full origin-left"
                      style={{
                        width: `${s.eng}%`,
                        background: `linear-gradient(90deg, ${s.color}80, ${s.color})`,
                        transform: barsReady ? "scaleX(1)" : "scaleX(0)",
                        transition: `transform 0.9s cubic-bezier(0.34,1.56,0.64,1) ${200 + i * 120}ms`,
                        transformOrigin: "left",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-4 flex items-center justify-between" style={{ borderTop: "1px solid rgba(14,27,42,0.06)" }}>
              <span className="text-xs" style={{ color: "rgba(13,25,41,0.38)" }}>District avg.</span>
              <span className="font-quicksand font-black text-2xl" style={{ color: CYAN_TEXT }}>87.5%</span>
            </div>
          </div>

          {/* Right: Heatmap + Bar chart */}
          <div className="lg:col-span-2 space-y-5">

            {/* Heatmap */}
            <div
              className="rounded-3xl p-6"
              style={{
                ...lightGlassCard,
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.7s ease 200ms, transform 0.7s ease 200ms",
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <p className="font-quicksand font-bold text-sm" style={{ color: "#0d1929" }}>Family Engagement Heatmap</p>
                <span className="text-xs" style={{ color: "rgba(13,25,41,0.35)" }}>5-week view</span>
              </div>
              <div className="grid mb-2" style={{ gridTemplateColumns: "repeat(7,1fr)", gap: 4 }}>
                {DAYS.map((d) => (
                  <div key={d} className="text-center text-xs font-semibold" style={{ color: "rgba(13,25,41,0.35)" }}>{d}</div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4 }}>
                {HEATMAP_DATA.flatMap((week, wi) =>
                  week.map((val, di) => {
                    const cellIdx  = wi * 7 + di;
                    const revealed = cellIdx < cellCount;
                    const isPeak   = val > 0.85;
                    return (
                      <div
                        key={`${wi}-${di}`}
                        className="rounded-lg"
                        style={{
                          height: 32,
                          background: revealed ? heatColor(val) : "rgba(14,27,42,0.04)",
                          border: isPeak && revealed
                            ? "1px solid rgba(22,163,74,0.35)"
                            : "1px solid rgba(14,27,42,0.05)",
                          transition: "background 0.3s ease, border-color 0.3s ease",
                        }}
                      />
                    );
                  })
                )}
              </div>
              <div className="flex items-center justify-between mt-3">
                <span className="text-xs" style={{ color: "rgba(13,25,41,0.32)" }}>Low</span>
                <div className="flex gap-1">
                  {[0.05, 0.2, 0.4, 0.6, 0.8, 0.95].map((v, i) => (
                    <div key={i} className="w-5 h-2 rounded-sm" style={{ background: heatColor(v) }} />
                  ))}
                </div>
                <span className="text-xs" style={{ color: "rgba(13,25,41,0.32)" }}>High</span>
              </div>
            </div>

            {/* Bar chart */}
            <div
              className="rounded-3xl p-6"
              style={{
                ...lightGlassCard,
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(20px)",
                transition: "opacity 0.7s ease 350ms, transform 0.7s ease 350ms",
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <p className="font-quicksand font-bold text-sm" style={{ color: "#0d1929" }}>Messages Sent · 12-Month Trend</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: "#0891b2" }} />
                  <span className="text-xs" style={{ color: "rgba(13,25,41,0.38)" }}>District-wide</span>
                </div>
              </div>
              <div className="flex items-end gap-1.5" style={{ height: 80 }}>
                {BAR_DATA.map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-lg origin-bottom"
                      style={{
                        height: `${h}%`,
                        maxHeight: "100%",
                        background: i === BAR_DATA.length - 1
                          ? "linear-gradient(180deg, #4be39a, #0891b2)"
                          : `rgba(8,145,178,${0.12 + (h / 100) * 0.3})`,
                        transform: barsReady ? "scaleY(1)" : "scaleY(0)",
                        transformOrigin: "bottom",
                        transition: `transform 0.8s cubic-bezier(0.34,1.56,0.64,1) ${i * 50}ms`,
                        boxShadow: i === BAR_DATA.length - 1 ? "0 0 8px rgba(8,145,178,0.2)" : "none",
                      }}
                    />
                  </div>
                ))}
              </div>
              <div className="flex gap-1.5 mt-1">
                {BAR_MONTHS.map((m, i) => (
                  <div key={m} className="flex-1 text-center font-medium" style={{ fontSize: 9, color: "rgba(13,25,41,0.25)" }}>
                    {i % 3 === 0 ? m : ""}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between mt-3 pt-3" style={{ borderTop: "1px solid rgba(14,27,42,0.06)" }}>
                <span className="text-xs font-montserrat" style={{ color: "rgba(13,25,41,0.38)" }}>12-month period</span>
                <span className="font-quicksand font-bold text-sm" style={{ color: GREEN }}>+38% year-over-year</span>
              </div>
            </div>
          </div>
        </div>

        {/* Insight chips */}
        <div
          className="flex flex-wrap gap-3 mt-2"
          style={{
            opacity: insightsIn ? 1 : 0,
            transform: insightsIn ? "translateY(0)" : "translateY(12px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          {[
            { icon: "M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",                                                                                                                                          text: "Peak engagement: Tuesday 9–11 AM",     color: CYAN_TEXT },
            { icon: "M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941",                                                                     text: "+18% engagement this semester",        color: GREEN    },
            { icon: "M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3",                                                                                              text: "Top language: Spanish (41% of families)", color: CYAN_TEXT },
            { icon: "M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871",                                                                           text: "7 consecutive award-winning years",     color: GREEN    },
          ].map((ins, i) => (
            <div
              key={ins.text}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl"
              style={{
                background: `${ins.color}09`,
                border: `1px solid ${ins.color}18`,
                animation: insightsIn ? `slideUp 0.4s ease ${i * 80}ms both` : "none",
              }}
            >
              <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke={ins.color} strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d={ins.icon} />
              </svg>
              <span className="text-sm font-montserrat" style={{ color: ins.color }}>{ins.text}</span>
            </div>
          ))}
        </div>

        <div className="mt-8" style={{ opacity: inView ? 1 : 0, transition: "opacity 0.8s ease 500ms" }}>
          <GhostBtn href="/solutions/districts" color={GREEN}>Explore District Tools</GhostBtn>
        </div>
      </div>
    </section>
  );
}

// ─── Combined export ──────────────────────────────────────────────────────────

export default function ProductStory() {
  return (
    <>
      <SectionDivider />
      <CommunicationSection />
      <SectionDivider />
      <EngagementSection />
      <SectionDivider />
      <AISection />
      <SectionDivider />
      <AnalyticsSection />
      <SectionDivider />
    </>
  );
}
