import PageHero from "@/components/PageHero";
import BubbleCard from "@/components/BubbleCard";
import CTASection from "@/components/CTASection";
import RevealWrapper from "@/components/RevealWrapper";
import AnimatedCounter from "@/components/AnimatedCounter";

const features = [
  { variant: "blue",  title: "District-Wide Broadcasts",  body: "Send urgent alerts, announcements, and updates to every school, teacher, and family in your district simultaneously — in 250+ languages." },
  { variant: "teal",  title: "Engagement Analytics",      body: "Real-time dashboards showing message open rates, family engagement levels, and communication trends across your entire district." },
  { variant: "coral", title: "Unified Platform",          body: "Replace fragmented tools. One platform connects district office, school admins, teachers, and families — no more email, flyers, and random apps." },
  { variant: "light", title: "Multilingual Outreach",     body: "Reach every family regardless of language. Bloomz's immersive translation ensures equitable access to district communication for all 250+ language communities." },
  { variant: "blue",  title: "School-Level Control",      body: "Delegate and customize. District admins set policies while school admins manage their buildings — all within one system." },
  { variant: "teal",  title: "Compliance & Reporting",    body: "Built-in ADA, WCAG 2.0, and CIPA compliance with exportable reports for board meetings, audits, and state reporting requirements." },
] as const;

export default function DistrictsPage() {
  return (
    <>
      <PageHero
        label="Solutions · Districts"
        title="Unify Your Entire District"
        titleHighlight="Under One Roof."
        subtitle="Bloomz gives district leaders the tools to communicate clearly, consistently, and equitably with every school, teacher, and family — in any language."
        primaryCTA={{ label: "Schedule a Demo", href: "/contact" }}
        secondaryCTA={{ label: "See Pricing", href: "/pricing" }}
        colorScheme="blue"
      />

      {/* Stats */}
      <section className="section-pad-sm bg-bloomz-light">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { target: 30000, suffix: "+", label: "Schools on Bloomz" },
            { target: 250,   suffix: "+", label: "Languages Supported" },
            { target: 30,    suffix: "%", label: "Performance Lift" },
            { target: 7,     suffix: "",  label: "Award Years" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl py-5 px-4 shadow-card">
              <div className="font-quicksand font-black text-3xl gradient-text">
                <AnimatedCounter target={s.target} suffix={s.suffix} />
              </div>
              <p className="text-xs text-gray-500 font-semibold mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="section-pad bg-white">
        <RevealWrapper className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-label">District-Level Tools</span>
          <h2 className="font-quicksand font-bold text-4xl md:text-5xl text-gray-900 mb-4">Everything a District Needs</h2>
          <p className="text-gray-500 text-lg">Powerful tools designed specifically for the complexity and scale of district-wide communication.</p>
        </RevealWrapper>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <RevealWrapper key={f.title} delay={(((i % 3) + 1) as 1 | 2 | 3)}>
              <BubbleCard variant={f.variant} title={f.title} body={f.body} />
            </RevealWrapper>
          ))}
        </div>
      </section>

      {/* Case Study */}
      <section className="section-pad bg-bloomz-light">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-10 shadow-card border border-bloomz-blue/10">
          <RevealWrapper>
            <span className="section-label">Case Study</span>
            <h3 className="font-quicksand font-bold text-3xl text-gray-900 mb-4">Weld County District 6, Colorado</h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              &ldquo;As a superintendent, I need to see what&apos;s happening across every school. Bloomz gives me that visibility in one dashboard. The admin reporting is unlike anything else I&apos;ve used in 20 years in education.&rdquo;
            </p>
            <p className="font-quicksand font-bold text-bloomz-teal">Dr. James Whitfield — Superintendent, Weld County District 6</p>
          </RevealWrapper>
        </div>
      </section>

      <CTASection
        title="Ready to Unify Your District?"
        subtitle="Join thousands of district leaders who use Bloomz to communicate clearly with every school and family — in any language."
        primaryLabel="Schedule a District Demo"
        secondaryLabel="Request a Quote"
      />
    </>
  );
}
