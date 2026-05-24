"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface Feature {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

interface FeatureSectionProps {
  badge: string;
  headline: string;
  headlineHighlight: string;
  body: string;
  features: Feature[];
  visual: React.ReactNode;
  reverse?: boolean;
  accentColor?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function FeatureSection({
  badge,
  headline,
  headlineHighlight,
  body,
  features,
  visual,
  reverse = false,
  accentColor = "#6FCCE8",
  ctaLabel = "Learn More",
  ctaHref = "/contact",
}: FeatureSectionProps) {
  const ref      = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const textContent = (
    <div
      className={`transition-all duration-700 ease-out ${vis ? "opacity-100 translate-x-0" : reverse ? "opacity-0 translate-x-8" : "opacity-0 -translate-x-8"}`}
    >
      {/* Badge */}
      <p
        className="text-xs font-bold uppercase tracking-[0.3em] mb-5"
        style={{ color: accentColor }}
      >
        {badge}
      </p>

      {/* Headline */}
      <h2
        className="font-quicksand font-black text-white mb-5 leading-tight"
        style={{ fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)" }}
      >
        {headline}{" "}
        <span
          style={{
            background: `linear-gradient(135deg, ${accentColor}, white)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {headlineHighlight}
        </span>
      </h2>

      {/* Body */}
      <p className="text-white/50 text-base leading-relaxed mb-8 font-montserrat max-w-lg">
        {body}
      </p>

      {/* Feature list */}
      <ul className="space-y-4 mb-10">
        {features.map((f) => (
          <li key={f.title} className="flex items-start gap-4">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
              style={{
                background: `${accentColor}18`,
                color: accentColor,
                border: `1px solid ${accentColor}28`,
              }}
            >
              {f.icon}
            </div>
            <div>
              <p className="text-white font-quicksand font-bold text-sm mb-0.5">{f.title}</p>
              <p className="text-white/45 text-sm font-montserrat leading-relaxed">{f.desc}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Link
        href={ctaHref}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-quicksand font-bold text-sm transition-all duration-200 hover:-translate-y-0.5"
        style={{
          background: `${accentColor}20`,
          color: accentColor,
          border: `1px solid ${accentColor}35`,
        }}
      >
        {ctaLabel}
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
        </svg>
      </Link>
    </div>
  );

  const visualContent = (
    <div
      className={`transition-all duration-700 ease-out delay-200 ${vis ? "opacity-100 translate-x-0" : reverse ? "opacity-0 -translate-x-8" : "opacity-0 translate-x-8"}`}
    >
      {visual}
    </div>
  );

  return (
    <section
      ref={ref}
      className="relative px-6 md:px-12 lg:px-20 py-28 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0B1829 0%, #060D1A 100%)",
      }}
    >
      {/* Ambient glow */}
      <div
        className="absolute pointer-events-none blur-3xl opacity-10 rounded-full"
        style={{
          width: 400,
          height: 400,
          [reverse ? "right" : "left"]: "-5%",
          top: "20%",
          background: `radial-gradient(circle, ${accentColor}, transparent)`,
        }}
      />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {reverse ? (
          <>
            {visualContent}
            {textContent}
          </>
        ) : (
          <>
            {textContent}
            {visualContent}
          </>
        )}
      </div>
    </section>
  );
}
