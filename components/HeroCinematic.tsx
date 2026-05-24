"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import PhoneMockup from "./PhoneMockup";

// ─── Data ─────────────────────────────────────────────────────────────────────

const TOOLS = [
  "Messages",       "Announcements",    "Calendar",       "Volunteer Signups",
  "Forms",          "Payments",         "Conferences",    "Student Portfolios",
  "Behavior Updates","Photos",          "Translation",    "AI Summaries",
  "District Analytics","Attendance",    "Alerts",         "Classroom Feed",
];

const NOTIFS = [
  { label: "15 new messages",   color: "#4be39a" },
  { label: "+20 PBIS points",   color: "#0891b2" },
  { label: "Event tomorrow",    color: "#ff6b6b" },
  { label: "3 new photos",      color: "#4be39a" },
  { label: "AI summary ready",  color: "#0891b2" },
];

const ACCENTS = ["#0891b2", "#4be39a", "#ff6b6b", "#16a34a"];
const accent  = (i: number) => ACCENTS[i % ACCENTS.length];

// ─── Orbital math ─────────────────────────────────────────────────────────────

function ring(idx: number, total: number, r: number) {
  const a = (idx / total) * Math.PI * 2 - Math.PI / 2;
  return { x: Math.cos(a) * r, y: Math.sin(a) * r };
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ToolChip({ label, color }: { label: string; color: string }) {
  return (
    <div
      style={{
        width: 158,
        height: 50,
        background: "rgba(255,255,255,0.9)",
        border: `1px solid ${color}40`,
        backdropFilter: "blur(16px) saturate(180%)",
        WebkitBackdropFilter: "blur(16px) saturate(180%)",
        boxShadow: `0 4px 20px rgba(0,0,50,0.08), 0 1px 4px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.95)`,
        borderRadius: 14,
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "0 14px",
        willChange: "transform, opacity",
      }}
    >
      <div
        style={{
          width: 7, height: 7,
          borderRadius: "50%",
          background: color,
          flexShrink: 0,
          boxShadow: `0 0 8px ${color}aa`,
        }}
      />
      <span
        style={{
          color: "rgba(13,25,41,0.85)",
          fontSize: 11.5,
          fontWeight: 700,
          fontFamily: "var(--font-quicksand), sans-serif",
          lineHeight: 1.2,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {label}
      </span>
    </div>
  );
}

function NotifBadge({ label, color }: { label: string; color: string }) {
  return (
    <div
      style={{
        background: `${color}ee`,
        borderRadius: 999,
        padding: "8px 16px",
        display: "flex",
        alignItems: "center",
        gap: 7,
        backdropFilter: "blur(20px)",
        boxShadow: `0 4px 24px rgba(0,0,0,0.12), 0 0 16px ${color}44, inset 0 1px 0 rgba(255,255,255,0.3)`,
        whiteSpace: "nowrap",
        willChange: "transform, opacity",
      }}
    >
      <div
        style={{
          width: 6, height: 6, borderRadius: "50%",
          background: "white", opacity: 0.85,
          animation: "pulseDot 2s ease-in-out infinite",
        }}
      />
      <span
        style={{
          color: "#0d1929",
          fontSize: 11,
          fontWeight: 800,
          fontFamily: "var(--font-quicksand), sans-serif",
          letterSpacing: "0.01em",
        }}
      >
        {label}
      </span>
    </div>
  );
}

function DashboardBackground() {
  const bars = [72, 85, 58, 91, 78, 64, 88, 95, 76, 83];
  return (
    <div
      style={{
        width: "min(700px, 90vw)",
        height: "min(480px, 60vh)",
        borderRadius: 28,
        background: "rgba(255,255,255,0.94)",
        border: "1px solid rgba(14,27,42,0.08)",
        backdropFilter: "blur(28px)",
        padding: 28,
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gridTemplateRows: "auto 1fr",
        gap: 16,
        boxShadow: "0 8px 40px rgba(0,0,60,0.1), 0 2px 8px rgba(0,0,0,0.04), 0 0 0 1px rgba(14,27,42,0.04)",
        willChange: "transform, opacity",
      }}
    >
      {[
        { label: "Messages Sent",    val: "14,291", color: "#0891b2", delta: "+12%" },
        { label: "Families Reached", val: "8,742",  color: "#16a34a", delta: "+8%"  },
        { label: "Avg. Open Rate",   val: "94.3%",  color: "#16a34a", delta: "+3%"  },
      ].map((s) => (
        <div
          key={s.label}
          style={{
            background: `${s.color}09`,
            border: `1px solid ${s.color}20`,
            borderRadius: 14,
            padding: "14px 16px",
          }}
        >
          <p style={{ color: "rgba(13,25,41,0.42)", fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 6 }}>
            {s.label}
          </p>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span style={{ color: "#0d1929", fontSize: 22, fontWeight: 900, fontFamily: "var(--font-quicksand)" }}>
              {s.val}
            </span>
            <span style={{ color: s.color, fontSize: 11, fontWeight: 700 }}>{s.delta}</span>
          </div>
        </div>
      ))}

      {/* Bar chart */}
      <div
        style={{
          gridColumn: "1 / -1",
          background: "rgba(14,27,42,0.02)",
          border: "1px solid rgba(14,27,42,0.05)",
          borderRadius: 14,
          padding: "16px 20px",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ color: "rgba(13,25,41,0.42)", fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Weekly Engagement
          </span>
          <span style={{ color: "#0891b2", fontSize: 10, fontWeight: 700 }}>Last 10 days</span>
        </div>
        <div style={{ display: "flex", gap: 5, alignItems: "flex-end", height: 64 }}>
          {bars.map((h, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: `${h}%`,
                borderRadius: 4,
                background: i === 9
                  ? "linear-gradient(180deg, #4be39a 0%, #0891b2 100%)"
                  : `rgba(8,145,178,${0.1 + (h / 100) * 0.28})`,
                boxShadow: i === 9 ? "0 0 8px rgba(75,227,154,0.3)" : "none",
              }}
            />
          ))}
        </div>
        <div style={{ display: "flex", gap: 5 }}>
          {["M","T","W","T","F","S","S","M","T","W"].map((d, i) => (
            <div key={i} style={{ flex: 1, textAlign: "center", color: "rgba(13,25,41,0.25)", fontSize: 9 }}>
              {d}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────

export default function HeroCinematic() {
  const containerRef  = useRef<HTMLDivElement>(null);
  const logoRef       = useRef<HTMLDivElement>(null);
  const taglineRef    = useRef<HTMLDivElement>(null);
  const titleRef      = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const cardRefs      = useRef<(HTMLDivElement | null)[]>([]);
  const notifRefs     = useRef<(HTMLDivElement | null)[]>([]);
  const phoneWrapRef  = useRef<HTMLDivElement>(null);
  const dashRef       = useRef<HTMLDivElement>(null);
  const ctaRef        = useRef<HTMLDivElement>(null);
  const ring1Ref      = useRef<HTMLDivElement>(null);
  const ring2Ref      = useRef<HTMLDivElement>(null);
  const ring3Ref      = useRef<HTMLDivElement>(null);
  const particleRef   = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cleanupFn: (() => void) | null = null;

    (async () => {
      const { gsap }          = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      const container = containerRef.current;
      if (!container) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      const clamp = (v: number, max: number) => Math.min(v, max);
      const rI = clamp(vw * 0.18, 210);
      const rO = clamp(vw * 0.31, 355);
      const r1 = clamp(vw * 0.11, 130);
      const r2 = clamp(vw * 0.21, 245);
      const r3 = clamp(vw * 0.33, 375);

      const orbPos = TOOLS.map((_, i) =>
        ring(Math.floor(i / 2), 8, i % 2 === 0 ? rI : rO)
      );
      const chaosPos = TOOLS.map((_, i) => {
        const a    = i * Math.PI * 2 * 1.6180339887;
        const frac = 0.19 + (i % 6) * 0.054;
        return {
          x:   Math.cos(a) * frac * vw * 0.44,
          y:   Math.sin(a) * frac * vh * 0.36,
          rot: ((i * 53 + 17) % 34) * (i % 2 === 0 ? 1 : -1),
          scl: 0.70 + (i % 5) * 0.07,
        };
      });
      const ringPos = TOOLS.map((_, i) => {
        if (i < 4)  return ring(i,      4, r1);
        if (i < 10) return ring(i - 4,  6, r2);
        return           ring(i - 10,   6, r3);
      });
      const notifXY = [
        { x: -vw * 0.31, y: -vh * 0.22 },
        { x:  vw * 0.27, y: -vh * 0.20 },
        { x: -vw * 0.29, y:  vh * 0.23 },
        { x:  vw * 0.25, y:  vh * 0.21 },
        { x:  vw * 0.01, y: -vh * 0.29 },
      ];

      [[ring1Ref, r1], [ring2Ref, r2], [ring3Ref, r3]].forEach(([ref, r]) => {
        const el = (ref as React.RefObject<HTMLDivElement>).current;
        if (!el) return;
        const d = (r as number) * 2 + 174;
        el.style.width  = `${d}px`;
        el.style.height = `${d}px`;
      });

      const ctx = gsap.context(() => {
        gsap.set(cardRefs.current, {
          xPercent: -50, yPercent: -50,
          x: 0, y: 0,
          scale: 0.35, opacity: 0, rotation: 0, filter: "blur(0px)",
        });
        notifRefs.current.forEach((el, i) => {
          gsap.set(el, {
            xPercent: -50, yPercent: -50,
            x: notifXY[i].x, y: notifXY[i].y,
            opacity: 0, scale: 0.5, filter: "blur(8px)",
          });
        });
        gsap.set(phoneWrapRef.current,  { opacity: 0, scale: 0.38, filter: "blur(14px)" });
        gsap.set(dashRef.current,       { opacity: 0, scale: 0.88, y: 30 });
        gsap.set(ctaRef.current,        { opacity: 0, y: 28 });
        gsap.set([ring1Ref.current, ring2Ref.current, ring3Ref.current], { opacity: 0 });
        gsap.set(logoRef.current,       { opacity: 1, scale: 1 });
        gsap.set(taglineRef.current,    { opacity: 1, y: 0 });
        gsap.set(titleRef.current,      { opacity: 1, y: 0 });
        gsap.set(scrollHintRef.current, { opacity: 1 });

        const tl = gsap.timeline({ defaults: { ease: "power2.inOut" } });

        tl.to(scrollHintRef.current, { opacity: 0, y: 10, duration: 0.3, ease: "power1.in" }, 0.0);
        tl.to(logoRef.current, { scale: 1.1, duration: 0.35, ease: "power2.out", yoyo: true, repeat: 1 }, 0.05);

        cardRefs.current.forEach((el, i) => {
          tl.to(el, {
            x: orbPos[i].x, y: orbPos[i].y,
            scale: 1, opacity: 1, rotation: 0, filter: "blur(0px)",
            duration: 0.72, ease: "back.out(1.5)",
          }, i * 0.052);
        });

        tl.to(taglineRef.current, { opacity: 0, y: -12, duration: 0.35, ease: "power2.in" }, 0.55);
        tl.to(titleRef.current,   { opacity: 0, y: -22, duration: 0.40, ease: "power2.in" }, 0.65);
        tl.to(logoRef.current,    { scale: 0.72, opacity: 0.45, duration: 0.55 }, 1.0);

        cardRefs.current.forEach((el, i) => {
          tl.to(el, {
            x: chaosPos[i].x, y: chaosPos[i].y,
            rotation: chaosPos[i].rot,
            scale: chaosPos[i].scl,
            filter: "blur(0.8px)",
            duration: 1.0, ease: "power3.inOut",
          }, 1.5 + i * 0.038);
        });
        notifRefs.current.forEach((el, i) => {
          tl.to(el, {
            opacity: 1, scale: 1, filter: "blur(0px)",
            duration: 0.36, ease: "back.out(1.7)",
          }, 2.1 + i * 0.22);
        });

        notifRefs.current.forEach((el, i) => {
          tl.to(el, {
            opacity: 0, scale: 0.6, filter: "blur(6px)",
            duration: 0.38, ease: "power2.in",
          }, 3.5 + i * 0.05);
        });

        tl.to(ring1Ref.current, { opacity: 1, duration: 0.5 }, 3.9);
        tl.to(ring2Ref.current, { opacity: 1, duration: 0.5 }, 4.0);
        tl.to(ring3Ref.current, { opacity: 1, duration: 0.5 }, 4.1);
        tl.to(logoRef.current,  { opacity: 1, scale: 1.0, duration: 0.55, ease: "power2.out" }, 3.65);

        cardRefs.current.forEach((el, i) => {
          tl.to(el, {
            x: ringPos[i].x, y: ringPos[i].y,
            rotation: 0, scale: 1, opacity: 1, filter: "blur(0px)",
            duration: 0.92, ease: "power2.inOut",
          }, 3.9 + i * 0.042);
        });

        tl.to([ring1Ref.current, ring2Ref.current, ring3Ref.current], {
          opacity: 0, duration: 0.5, ease: "power2.in",
        }, 5.5);

        cardRefs.current.forEach((el, i) => {
          tl.to(el, {
            x: 0, y: 0, scale: 0.22, opacity: 0,
            rotation: 0, filter: "blur(8px)",
            duration: 0.82, ease: "power3.in",
          }, 5.5 + i * 0.030);
        });

        tl.to(logoRef.current, { scale: 1.25, opacity: 1, duration: 0.38, ease: "power2.out" }, 5.5);
        tl.to(logoRef.current, { scale: 0.4,  opacity: 0, duration: 0.55, ease: "power3.in" }, 6.5);

        tl.to(dashRef.current, {
          opacity: 1, scale: 1, y: 0,
          duration: 0.85, ease: "power2.out",
        }, 7.5);
        tl.to(phoneWrapRef.current, {
          opacity: 1, scale: 1, filter: "blur(0px)",
          duration: 1.0, ease: "elastic.out(1, 0.65)",
        }, 7.85);

        tl.to(ctaRef.current, {
          opacity: 1, y: 0, duration: 0.65, ease: "power2.out",
        }, 9.0);

        ScrollTrigger.create({
          trigger:   container,
          start:     "top top",
          end:       "bottom bottom",
          scrub:     1.5,
          animation: tl,
        });

      }, container);

      cleanupFn = () => ctx.revert();
    })();

    return () => { cleanupFn?.(); };
  }, []);

  return (
    <div ref={containerRef} style={{ height: "220vh" }}>
      <div
        className="sticky top-0 h-screen overflow-hidden"
        style={{
          background: "linear-gradient(160deg, #f0f7ff 0%, #f5fafe 55%, #f0f7ff 100%)",
          willChange: "transform",
        }}
      >
        {/* ── Ambient glow blobs ── */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute rounded-full blur-3xl animate-blob"
            style={{ width: 700, height: 700, top: "-10%", left: "15%", opacity: 0.06,
              background: "radial-gradient(circle, #4be39a, transparent 65%)" }} />
          <div className="absolute rounded-full blur-3xl animate-blob"
            style={{ width: 500, height: 500, bottom: "-5%", right: "10%", opacity: 0.05,
              background: "radial-gradient(circle, #0891b2, transparent 65%)", animationDelay: "3.5s" }} />
          <div className="absolute rounded-full blur-3xl animate-blob"
            style={{ width: 380, height: 380, top: "35%", left: "55%", opacity: 0.04,
              background: "radial-gradient(circle, #ff6b6b, transparent 65%)", animationDelay: "6s" }} />
        </div>

        {/* ── Floating micro-particles ── */}
        <div ref={particleRef} className="absolute inset-0 pointer-events-none overflow-hidden">
          {Array.from({ length: 22 }).map((_, i) => (
            <div key={i}
              className="absolute rounded-full animate-float"
              style={{
                width:  1 + (i % 3),
                height: 1 + (i % 3),
                background: ACCENTS[i % 4],
                opacity: 0.12 + (i % 5) * 0.04,
                top:  `${(i * 23 + 7)  % 88 + 6}%`,
                left: `${(i * 37 + 13) % 88 + 6}%`,
                animationDuration: `${4 + (i % 5)}s`,
                animationDelay:    `${(i * 0.38) % 3.5}s`,
              }}
            />
          ))}
        </div>

        {/* ── Orbit guide rings ── */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 3 }}>
          <div ref={ring1Ref} className="absolute rounded-full"
            style={{ border: "1px solid rgba(14,27,42,0.1)", position: "absolute" }} />
          <div ref={ring2Ref} className="absolute rounded-full"
            style={{ border: "1px solid rgba(14,27,42,0.07)", position: "absolute" }} />
          <div ref={ring3Ref} className="absolute rounded-full"
            style={{ border: "1px solid rgba(14,27,42,0.05)", position: "absolute" }} />
        </div>

        {/* ── 16 Tool Cards ── */}
        {TOOLS.map((tool, i) => (
          <div
            key={tool}
            ref={(el) => { cardRefs.current[i] = el; }}
            className="absolute"
            style={{ top: "50%", left: "50%", zIndex: 5, pointerEvents: "none" }}
          >
            <ToolChip label={tool} color={accent(i)} />
          </div>
        ))}

        {/* ── Notification badges ── */}
        {NOTIFS.map((n, i) => (
          <div
            key={n.label}
            ref={(el) => { notifRefs.current[i] = el; }}
            className="absolute"
            style={{ top: "50%", left: "50%", zIndex: 6, pointerEvents: "none" }}
          >
            <NotifBadge label={n.label} color={n.color} />
          </div>
        ))}

        {/* ── Center: Logo + Hero Text ── */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          style={{ zIndex: 10 }}
        >
          {/* Logo mark */}
          <div ref={logoRef} className="relative mb-6">
            <div
              className="mx-auto"
              style={{
                width: 80, height: 80,
                background: "#44bee1",
                borderRadius: 18,
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 0 24px rgba(68,190,225,0.45), 0 8px 24px rgba(0,0,0,0.1)",
              }}
            >
              <span className="font-quicksand font-black text-4xl leading-none" style={{ color: "#ffffff" }}>b</span>
            </div>
            <div
              className="absolute -inset-5 rounded-full opacity-20 blur-2xl pointer-events-none"
              style={{ background: "radial-gradient(circle, #44bee1 0%, transparent 70%)" }}
            />
          </div>

          {/* Tagline */}
          <div ref={taglineRef}>
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4 text-center"
              style={{ color: "rgba(3,105,161,0.7)" }}>
              The Future of School Communication
            </p>
          </div>

          {/* Main headline */}
          <div ref={titleRef} className="text-center px-4">
            <h1
              className="font-quicksand font-black leading-[1.06] mb-5"
              style={{
                fontSize: "clamp(2.6rem, 5.5vw, 4.8rem)",
                color: "#0d1929",
                letterSpacing: "-0.03em",
              }}
            >
              One Platform.
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, #0369a1 0%, #16a34a 100%)",
                  backgroundSize: "200% auto",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  animation: "shimmer 4s linear infinite",
                  display: "inline-block",
                }}
              >
                Every Connection.
              </span>
            </h1>
            <p className="text-base leading-relaxed max-w-md mx-auto font-montserrat"
              style={{ color: "rgba(13,25,41,0.52)" }}>
              Messaging, translation, PBIS, AI, calendars, payments — unified for 30,000+ schools.
            </p>
          </div>

          {/* Scroll hint */}
          <div
            ref={scrollHintRef}
            className="absolute bottom-0 left-0 right-0 flex flex-col items-center pb-10"
          >
            <p className="text-xs tracking-[0.25em] uppercase mb-2" style={{ color: "rgba(13,25,41,0.32)" }}>
              Scroll to explore
            </p>
            <div className="w-5 h-8 rounded-full flex items-start justify-center pt-1.5"
              style={{ border: "1px solid rgba(13,25,41,0.18)" }}>
              <div
                className="w-1 h-2 rounded-full opacity-70"
                style={{ background: "#0891b2", animation: "floatSlow 1.5s ease-in-out infinite" }}
              />
            </div>
          </div>
        </div>

        {/* ── Dashboard Background ── */}
        <div
          ref={dashRef}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ zIndex: 7 }}
        >
          <DashboardBackground />
        </div>

        {/* ── Phone Mockup ── */}
        <div
          ref={phoneWrapRef}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ zIndex: 8 }}
        >
          <PhoneMockup />
        </div>

        {/* ── Final CTA ── */}
        <div
          ref={ctaRef}
          className="absolute inset-x-0 flex flex-col items-center"
          style={{ bottom: "5vh", zIndex: 9, pointerEvents: "auto" }}
        >
          <p
            className="text-xs font-bold uppercase tracking-[0.25em] mb-5"
            style={{ color: "rgba(13,25,41,0.35)" }}
          >
            All your school communication, unified
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full font-quicksand font-bold text-sm transition-all duration-200 hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(135deg, #4be39a, #7ceeff)",
                color: "#0d1929",
                boxShadow: "0 0 24px rgba(75,227,154,0.35), 0 0 48px rgba(124,238,255,0.12), 0 4px 16px rgba(0,0,0,0.1)",
              }}
            >
              Get a Free Demo
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <Link
              href="/solutions/districts"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-quicksand font-bold text-sm transition-all duration-200"
              style={{
                border: "1px solid rgba(14,27,42,0.15)",
                color: "rgba(13,25,41,0.6)",
                backdropFilter: "blur(8px)",
                background: "rgba(255,255,255,0.6)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#0369a1";
                (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(3,105,161,0.3)";
                (e.currentTarget as HTMLAnchorElement).style.background = "rgba(3,105,161,0.05)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "rgba(13,25,41,0.6)";
                (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(14,27,42,0.15)";
                (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.6)";
              }}
            >
              See All Features
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
