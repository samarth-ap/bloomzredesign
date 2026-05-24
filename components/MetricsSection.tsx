"use client";
import { useEffect, useRef, useState } from "react";

const metrics = [
  {
    value: 30000,
    suffix: "+",
    label: "Schools Trust Bloomz",
    sub: "Across all 50 states",
    color: "#0891b2",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21M3 21h18M12 6.75h.008v.008H12V6.75Z" />
      </svg>
    ),
  },
  {
    value: 250,
    suffix: "+",
    label: "Languages Supported",
    sub: "Real-time immersive translation",
    color: "#16a34a",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253" />
      </svg>
    ),
  },
  {
    value: 4.9,
    suffix: "/5",
    label: "Average Rating",
    sub: "Across all verified reviews",
    color: "#dc2626",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
      </svg>
    ),
  },
  {
    value: 7,
    suffix: "",
    label: "Award-Winning Years",
    sub: "Consecutive industry recognition",
    color: "#16a34a",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 0 1 3 3h-15a3 3 0 0 1 3-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.007 0H9.497m5.007 0a7.454 7.454 0 0 1-.982-3.172M9.497 14.25a7.454 7.454 0 0 0 .981-3.172M5.25 4.236c-.982.143-1.954.317-2.916.52A6.003 6.003 0 0 0 7.73 9.728M5.25 4.236V4.5c0 2.108.966 3.99 2.48 5.228M5.25 4.236V2.721C7.456 2.41 9.71 2.25 12 2.25c2.291 0 4.545.16 6.75.47v1.516M7.73 9.728a6.726 6.726 0 0 0 2.748 1.35m8.272-6.842V4.5c0 2.108-.966 3.99-2.48 5.228m2.48-5.492a46.32 46.32 0 0 1 2.916.52 6.003 6.003 0 0 1-5.395 4.972m0 0a6.726 6.726 0 0 1-2.749 1.35m0 0a6.772 6.772 0 0 1-3.044 0" />
      </svg>
    ),
  },
];

function CounterCard({ metric, isVisible }: { metric: typeof metrics[0]; isVisible: boolean }) {
  const [count, setCount] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!isVisible || hasRun.current) return;
    hasRun.current = true;

    const target   = metric.value;
    const isFloat  = !Number.isInteger(target);
    const duration = 1800;
    const start    = performance.now();

    const tick = (now: number) => {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      const current  = isFloat
        ? parseFloat((eased * target).toFixed(1))
        : Math.round(eased * target);
      setCount(current);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [isVisible, metric.value]);

  const display = Number.isInteger(metric.value)
    ? count >= 1000
      ? `${(count / 1000).toFixed(count >= 10000 ? 0 : 1)}K`
      : count.toString()
    : count.toFixed(1);

  return (
    <div
      className="relative group rounded-3xl p-8 transition-all duration-500 hover:-translate-y-1.5"
      style={{
        background: "#ffffff",
        border: "1px solid rgba(14,27,42,0.07)",
        boxShadow: "0 2px 8px rgba(0,0,50,0.04), 0 8px 32px rgba(0,0,50,0.05)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = `${metric.color}30`;
        (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 40px rgba(0,0,60,0.1), 0 0 0 1px ${metric.color}18`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(14,27,42,0.07)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 8px rgba(0,0,50,0.04), 0 8px 32px rgba(0,0,50,0.05)";
      }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at top left, ${metric.color}07 0%, transparent 60%)` }}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
        style={{
          background: `${metric.color}0e`,
          color: metric.color,
          border: `1px solid ${metric.color}22`,
        }}
      >
        {metric.icon}
      </div>

      {/* Number */}
      <div className="flex items-baseline gap-1 mb-2">
        <span
          className="font-quicksand font-black"
          style={{
            fontSize: "clamp(2.4rem, 4vw, 3.2rem)",
            color: metric.color,
            lineHeight: 1,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {display}
        </span>
        <span
          className="font-quicksand font-black text-2xl"
          style={{ color: metric.color, opacity: 0.55 }}
        >
          {metric.suffix}
        </span>
      </div>

      {/* Label */}
      <p className="font-quicksand font-bold text-base mb-1" style={{ color: "#0d1929" }}>{metric.label}</p>
      <p className="text-sm font-montserrat" style={{ color: "rgba(13,25,41,0.45)" }}>{metric.sub}</p>

      {/* Bottom accent */}
      <div
        className="absolute bottom-0 left-8 right-8 h-px rounded-full"
        style={{
          background: `linear-gradient(to right, transparent, ${metric.color}40, transparent)`,
          opacity: 0.5,
        }}
      />
    </div>
  );
}

export default function MetricsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative px-6 md:px-12 lg:px-20 py-28 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #f5f9ff 50%, #ffffff 100%)" }}
    >
      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(14,27,42,1) 1px, transparent 1px), linear-gradient(90deg, rgba(14,27,42,1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          opacity: 0.018,
        }}
      />

      {/* Ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 pointer-events-none blur-3xl"
        style={{ background: "radial-gradient(ellipse, rgba(75,227,154,0.1), transparent 70%)" }}
      />

      {/* Section header */}
      <div className="text-center mb-16">
        <p
          className="text-xs font-bold uppercase tracking-[0.3em] mb-4"
          style={{ color: "#0369a1" }}
        >
          Trusted at Scale
        </p>
        <h2
          className="font-quicksand font-black mb-4"
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#0d1929", letterSpacing: "-0.025em" }}
        >
          The Numbers Speak{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #0369a1, #16a34a)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            for Themselves
          </span>
        </h2>
        <p className="text-lg max-w-xl mx-auto font-montserrat" style={{ color: "rgba(13,25,41,0.45)" }}>
          Seven consecutive award-winning years. 30,000+ schools. Millions of families connected.
        </p>
      </div>

      {/* Metrics grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {metrics.map((m) => (
          <CounterCard key={m.label} metric={m} isVisible={isVisible} />
        ))}
      </div>

      {/* Award badges */}
      <div className="mt-16 flex flex-wrap justify-center gap-3">
        {[
          "Tech & Learning 2023",
          "Back to School 2023",
          "EdTech Digest 2019–20",
          "ADA Certified",
          "CIPA Certified",
        ].map((badge) => (
          <span
            key={badge}
            className="px-4 py-2 rounded-full text-xs font-semibold font-montserrat"
            style={{
              background: "rgba(14,27,42,0.03)",
              border: "1px solid rgba(14,27,42,0.08)",
              color: "rgba(13,25,41,0.5)",
            }}
          >
            {badge}
          </span>
        ))}
      </div>
    </section>
  );
}
