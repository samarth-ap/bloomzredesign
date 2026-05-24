import HeroCinematic       from "@/components/HeroCinematic";
import MetricsSection      from "@/components/MetricsSection";
import ProductStory        from "@/components/ProductStory";
import TestimonialsSection from "@/components/TestimonialsSection";
import FinalCTA            from "@/components/FinalCTA";
import PhoneMockup         from "@/components/PhoneMockup";
import Link                from "next/link";

export default function HomePage() {
  return (
    <div style={{ background: "#ffffff" }}>

      {/* 1. Cinematic Scroll Hero */}
      <HeroCinematic />

      {/* 2. Trust Metrics */}
      <MetricsSection />

      {/* 3–6. Product Story */}
      <ProductStory />

      {/* 7. Mobile App Showcase */}
      <section
        className="relative px-6 md:px-12 lg:px-20 py-28 overflow-hidden"
        style={{ background: "linear-gradient(180deg, #f5f9ff 0%, #ffffff 100%)" }}
      >
        {/* Top edge line */}
        <div
          className="absolute inset-x-0 top-0 h-px pointer-events-none"
          style={{ background: "linear-gradient(to right, transparent, rgba(75,227,154,0.35), transparent)" }}
        />

        {/* Ambient glow */}
        <div
          className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 pointer-events-none blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(8,145,178,0.07), transparent 70%)" }}
        />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Phones */}
          <div className="flex justify-center">
            <div className="flex gap-6 items-end">
              <div style={{ transform: "scale(0.85) translateY(28px)", opacity: 0.55 }}>
                <PhoneMockup />
              </div>
              <PhoneMockup />
              <div style={{ transform: "scale(0.85) translateY(28px)", opacity: 0.55 }}>
                <PhoneMockup />
              </div>
            </div>
          </div>

          {/* Copy */}
          <div>
            <p
              className="text-xs font-bold uppercase tracking-[0.3em] mb-5"
              style={{ color: "#0369a1" }}
            >
              Mobile App
            </p>
            <h2
              className="font-quicksand font-black mb-5 leading-tight"
              style={{ fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)", color: "#0d1929", letterSpacing: "-0.025em" }}
            >
              School Communication,{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #0369a1, #16a34a)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                in Your Pocket.
              </span>
            </h2>
            <p
              className="text-base leading-relaxed mb-8 font-montserrat"
              style={{ color: "rgba(13,25,41,0.52)" }}
            >
              The Bloomz app delivers real-time updates to parents on iOS and Android. No login required for families — they receive messages via push notification or SMS.
            </p>

            <div className="space-y-3 mb-10">
              {[
                "Push notifications with 95%+ open rate",
                "Works on any device — even feature phones via SMS",
                "Offline mode caches recent messages",
                "Available in 250+ languages out of the box",
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(22,163,74,0.1)", border: "1px solid rgba(22,163,74,0.22)" }}
                  >
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="#16a34a" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                  </div>
                  <span className="text-sm font-montserrat" style={{ color: "rgba(13,25,41,0.55)" }}>{point}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-quicksand font-bold text-sm transition-all hover:-translate-y-0.5"
                style={{
                  background: "linear-gradient(135deg, #4be39a, #7ceeff)",
                  color: "#0d1929",
                  boxShadow: "0 0 20px rgba(75,227,154,0.3), 0 4px 12px rgba(0,0,0,0.08)",
                }}
              >
                Get a Demo
              </Link>
              <Link
                href="/solutions/schools"
                className="text-sm font-semibold font-montserrat transition-colors hover:text-teal-600"
                style={{ color: "rgba(13,25,41,0.45)" }}
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Testimonials */}
      <TestimonialsSection />

      {/* 9. Final CTA */}
      <FinalCTA />
    </div>
  );
}
