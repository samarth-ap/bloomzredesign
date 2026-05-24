"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function FinalCTA() {
  const ref     = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative px-6 md:px-12 lg:px-20 py-40 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #f0f7ff 100%)" }}
    >
      {/* Central ambient glow */}
      <div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[500px] pointer-events-none blur-3xl"
        style={{ background: "radial-gradient(ellipse at center, rgba(75,227,154,0.1) 0%, rgba(8,145,178,0.06) 35%, transparent 70%)" }}
      />

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-80 h-80 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(8,145,178,0.07), transparent 70%)", opacity: 0.8 }} />
      <div className="absolute bottom-0 right-0 w-80 h-80 blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(75,227,154,0.08), transparent 70%)", opacity: 0.8 }} />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(14,27,42,1) 1px, transparent 1px), linear-gradient(90deg, rgba(14,27,42,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          opacity: 0.02,
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">

        {/* Logo mark */}
        <div className={`mb-10 transition-all duration-1000 ${vis ? "opacity-100 scale-100" : "opacity-0 scale-75"}`}>
          <div
            className="w-24 h-24 rounded-[22px] mx-auto flex items-center justify-center"
            style={{
              background: "#44bee1",
              boxShadow: "0 0 40px rgba(68,190,225,0.35), 0 12px 32px rgba(0,0,0,0.08)",
            }}
          >
            <span
              className="font-quicksand font-black text-5xl leading-none"
              style={{ color: "#ffffff" }}
            >
              b
            </span>
          </div>
        </div>

        {/* Headline */}
        <div className={`transition-all duration-1000 delay-200 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2
            className="font-quicksand font-black mb-3 leading-tight"
            style={{ fontSize: "clamp(2.8rem, 6vw, 5.5rem)", color: "#0d1929", letterSpacing: "-0.03em" }}
          >
            Where School Communities
          </h2>
          <h2
            className="font-quicksand font-black mb-8 leading-tight"
            style={{
              fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
              background: "linear-gradient(135deg, #0369a1 0%, #16a34a 100%)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              animation: "shimmer 5s linear infinite",
              letterSpacing: "-0.03em",
            }}
          >
            Bloom.
          </h2>
        </div>

        {/* Sub-copy */}
        <div className={`transition-all duration-1000 delay-300 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-xl max-w-2xl mx-auto leading-relaxed font-montserrat mb-12"
            style={{ color: "rgba(13,25,41,0.52)" }}>
            Join 30,000+ schools that trust Bloomz to bring families, teachers, and administrators together — in every language, on every device.
          </p>
        </div>

        {/* CTAs */}
        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 transition-all duration-1000 delay-500 ${vis ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full font-quicksand font-bold text-lg transition-all duration-200 hover:-translate-y-1"
            style={{
              background: "linear-gradient(135deg, #4be39a, #7ceeff)",
              color: "#0d1929",
              boxShadow: "0 0 32px rgba(75,227,154,0.35), 0 0 64px rgba(124,238,255,0.12), 0 8px 24px rgba(0,0,0,0.1)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 48px rgba(75,227,154,0.5), 0 0 96px rgba(124,238,255,0.18), 0 12px 32px rgba(0,0,0,0.14)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 32px rgba(75,227,154,0.35), 0 0 64px rgba(124,238,255,0.12), 0 8px 24px rgba(0,0,0,0.1)";
            }}
          >
            Schedule a Free Demo
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full font-quicksand font-bold text-lg transition-all duration-200 hover:-translate-y-0.5"
            style={{
              border: "1px solid rgba(14,27,42,0.15)",
              color: "rgba(13,25,41,0.65)",
              background: "rgba(255,255,255,0.7)",
              backdropFilter: "blur(12px)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "#0369a1";
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(3,105,161,0.3)";
              (e.currentTarget as HTMLAnchorElement).style.background = "rgba(3,105,161,0.05)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLAnchorElement).style.color = "rgba(13,25,41,0.65)";
              (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(14,27,42,0.15)";
              (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.7)";
            }}
          >
            View Pricing
          </Link>
        </div>

        {/* Trust badges */}
        <div className={`flex flex-wrap justify-center gap-6 items-center transition-all duration-1000 delay-700 ${vis ? "opacity-100" : "opacity-0"}`}>
          {[
            "No credit card required",
            "Response within 1 business day",
            "Guided onboarding included",
          ].map((b) => (
            <div key={b} className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(22,163,74,0.1)", border: "1px solid rgba(22,163,74,0.22)" }}
              >
                <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="#16a34a" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
              </div>
              <span className="text-sm font-montserrat" style={{ color: "rgba(13,25,41,0.48)" }}>{b}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
