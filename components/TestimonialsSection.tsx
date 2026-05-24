"use client";

const testimonials = [
  { name: "Maria Gonzalez",      role: "Principal",          school: "Humboldt Park Elementary",   color: "#0891b2",  initials: "MG", stars: 5, quote: "Bloomz completely transformed how we communicate with our families. The translation feature alone has made an incredible difference for our Spanish-speaking community." },
  { name: "Dr. James Whitfield", role: "Superintendent",     school: "Weld County District 6",      color: "#16a34a",  initials: "JW", stars: 5, quote: "As a superintendent, I need visibility across every school in one dashboard. Bloomz gives me that — unlike anything I've used in 20 years in education." },
  { name: "Sarah Chen",          role: "3rd Grade Teacher",  school: "Earth School, Brooklyn NY",   color: "#dc2626",  initials: "SC", stars: 5, quote: "Bliss AI saves me at least an hour every week. I just type what I want to say and it writes a beautiful message. My parents love the newsletters." },
  { name: "David Park",          role: "Assistant Principal", school: "Oakridge Elementary",         color: "#0891b2",  initials: "DP", stars: 5, quote: "Parent conference scheduling used to be a nightmare — 300 paper slips. Bloomz made it completely automated. Parents book online in their language." },
  { name: "Rosa Hernandez",      role: "Parent",             school: "White River USD, Arizona",    color: "#16a34a",  initials: "RH", stars: 5, quote: "Before Bloomz I missed so many school updates because they were only in English. Now I get everything in Spanish on my phone. I feel like I belong." },
  { name: "Thomas Wright",       role: "IT Director",        school: "Greeley-Evans District, CO",  color: "#0891b2",  initials: "TW", stars: 5, quote: "Integration with PowerSchool was seamless. Configured in a day. CIPA and ADA compliance out of the box made our district counsel very happy." },
  { name: "Jennifer Moss",       role: "2nd Grade Teacher",  school: "Humboldt Park Elementary",    color: "#dc2626",  initials: "JM", stars: 5, quote: "I love the portfolio feature. I snap a photo of student work and parents see it instantly. The reactions from families bring so much joy to my classroom." },
  { name: "Carlos Rivera",       role: "Parent",             school: "Earth School, Brooklyn NY",   color: "#16a34a",  initials: "CR", stars: 5, quote: "My son's teacher sends weekly newsletters through Bloomz and they are so beautifully made. I actually read every single one." },
];

const row1 = [...testimonials.slice(0, 4), ...testimonials.slice(0, 4)];
const row2 = [...testimonials.slice(4), ...testimonials.slice(4)];

function TestimonialCard({ t }: { t: typeof testimonials[0] }) {
  return (
    <div
      className="flex-shrink-0 w-80 rounded-3xl p-6 mx-3 transition-all duration-300 hover:-translate-y-1"
      style={{
        background: "#ffffff",
        border: "1px solid rgba(14,27,42,0.07)",
        boxShadow: "0 2px 8px rgba(0,0,50,0.04), 0 8px 24px rgba(0,0,50,0.05)",
      }}
    >
      {/* Stars */}
      <div className="flex gap-0.5 mb-4">
        {Array.from({ length: t.stars }).map((_, i) => (
          <svg key={i} className="w-3.5 h-3.5" fill="#16a34a" viewBox="0 0 24 24">
            <path d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
          </svg>
        ))}
      </div>

      {/* Quote */}
      <p className="text-sm leading-relaxed font-montserrat mb-5 italic" style={{ color: "rgba(13,25,41,0.62)" }}>
        &ldquo;{t.quote}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center font-quicksand font-bold text-sm flex-shrink-0"
          style={{
            background: `${t.color}12`,
            border: `1px solid ${t.color}28`,
            color: t.color,
          }}
        >
          {t.initials}
        </div>
        <div>
          <p className="font-quicksand font-bold text-sm" style={{ color: "#0d1929" }}>{t.name}</p>
          <p className="text-xs font-semibold" style={{ color: t.color }}>{t.role}</p>
          <p className="text-xs font-montserrat" style={{ color: "rgba(13,25,41,0.35)" }}>{t.school}</p>
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      className="relative py-28 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, #f5f9ff 50%, #ffffff 100%)" }}
    >
      {/* Ambient top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-48 pointer-events-none blur-3xl"
        style={{ background: "radial-gradient(ellipse, rgba(75,227,154,0.08), transparent 70%)" }}
      />

      {/* Header */}
      <div className="text-center mb-16 px-6">
        <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4" style={{ color: "#0369a1" }}>
          What Educators Say
        </p>
        <h2
          className="font-quicksand font-black mb-4"
          style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "#0d1929", letterSpacing: "-0.025em" }}
        >
          Loved by{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #0369a1, #16a34a)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Real Educators
          </span>
        </h2>
        <p className="text-lg max-w-xl mx-auto font-montserrat" style={{ color: "rgba(13,25,41,0.45)" }}>
          From teachers to superintendents, Bloomz users across America share their stories.
        </p>
      </div>

      {/* Row 1 — slides left */}
      <div className="relative mb-4 overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #ffffff, transparent)" }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #ffffff, transparent)" }} />
        <div className="flex" style={{ animation: "slideLeft 40s linear infinite" }}>
          {row1.map((t, i) => (
            <TestimonialCard key={`r1-${i}`} t={t} />
          ))}
        </div>
      </div>

      {/* Row 2 — slides right */}
      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #ffffff, transparent)" }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #ffffff, transparent)" }} />
        <div className="flex" style={{ animation: "slideRight 40s linear infinite" }}>
          {row2.map((t, i) => (
            <TestimonialCard key={`r2-${i}`} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
