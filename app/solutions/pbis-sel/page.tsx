import PageHero from "@/components/PageHero";
import BubbleCard from "@/components/BubbleCard";
import CTASection from "@/components/CTASection";
import RevealWrapper from "@/components/RevealWrapper";

const features = [
  { variant: "blue",  title: "Positive Behavior Tracking",  body: "Recognize and reward positive behavior in real time. Teachers log PBIS points that are instantly visible to families and administrators." },
  { variant: "coral", title: "SEL Check-Ins",               body: "Simple, age-appropriate social-emotional check-ins help teachers understand how students are feeling — and share insights with families." },
  { variant: "teal",  title: "Behavior Analytics",          body: "Visual dashboards track behavior trends across classrooms, grade levels, and schools — helping leaders make data-informed decisions." },
  { variant: "light", title: "Family Visibility",           body: "Parents see their child's positive behavior milestones and SEL progress in real time — strengthening home-school connection." },
  { variant: "blue",  title: "Goal Setting",                body: "Students and teachers set measurable behavior and social-emotional goals together, tracked automatically within Bloomz." },
  { variant: "teal",  title: "Recognition & Rewards",       body: "Celebrate student achievements with digital recognition messages sent directly to families — making every win feel special." },
] as const;

export default function PbisSELPage() {
  return (
    <>
      <PageHero
        label="Solutions · PBIS / SEL"
        title="Build a Positive School"
        titleHighlight="Culture."
        subtitle="Bloomz's PBIS and SEL tools help schools reinforce positive behavior, support social-emotional wellness, and keep families in the loop — all in one platform."
        primaryCTA={{ label: "Schedule a Demo", href: "/contact" }}
        secondaryCTA={{ label: "Explore All Solutions", href: "/#features" }}
        colorScheme="teal"
      />

      <section className="section-pad-sm bg-bloomz-light">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {[
            { label: "PBIS",    desc: "Positive Behavioral Interventions & Supports" },
            { label: "SEL",     desc: "Social-Emotional Learning tools built-in" },
            { label: "Unified", desc: "Families see it all in real time" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl p-6 shadow-card">
              <p className="font-quicksand font-black text-2xl text-bloomz-teal">{s.label}</p>
              <p className="text-gray-500 text-sm mt-1">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-white">
        <RevealWrapper className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-label">PBIS & SEL Tools</span>
          <h2 className="font-quicksand font-bold text-4xl md:text-5xl text-gray-900 mb-4">Every Tool for a Thriving School Culture</h2>
          <p className="text-gray-500 text-lg">From tracking positive behavior to SEL wellness checks — all seamlessly integrated with your existing communication.</p>
        </RevealWrapper>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <RevealWrapper key={f.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <BubbleCard variant={f.variant} title={f.title} body={f.body} />
            </RevealWrapper>
          ))}
        </div>
      </section>

      <section className="section-pad bg-bloomz-teal text-white">
        <div className="max-w-3xl mx-auto text-center">
          <RevealWrapper>
            <h2 className="font-quicksand font-bold text-4xl mb-5">Research-Backed Results</h2>
            <p className="text-white/85 text-xl leading-relaxed mb-6">
              Independent researchers found a <strong>30% improvement in school performance</strong> among schools using Bloomz — across 203 public schools in 37 states. Positive behavior and family engagement go hand in hand.
            </p>
            <div className="inline-block bg-white/15 border border-white/25 rounded-2xl px-6 py-3 text-white/80 text-sm">
              Based on independent research of 203 public schools across 37 U.S. states
            </div>
          </RevealWrapper>
        </div>
      </section>

      <CTASection
        title="Build the School Culture Your Students Deserve"
        subtitle="Bloomz PBIS and SEL tools help you reinforce what's working, support what needs attention, and keep families engaged."
        primaryLabel="Schedule a Demo"
        secondaryLabel="See Pricing"
      />
    </>
  );
}
