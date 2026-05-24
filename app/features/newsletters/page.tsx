import PageHero from "@/components/PageHero";
import BubbleCard from "@/components/BubbleCard";
import CTASection from "@/components/CTASection";
import RevealWrapper from "@/components/RevealWrapper";

const features = [
  { variant: "blue",  title: "Drag-and-Drop Editor",   body: "Build beautiful newsletters without any design skills. Drag in photos, text blocks, buttons, and more — it just works." },
  { variant: "coral", title: "Professional Templates",  body: "Choose from a library of educator-designed templates for weekly updates, monthly roundups, event announcements, and more." },
  { variant: "teal",  title: "AI-Assisted Copy",       body: "Let Bliss AI draft your newsletter content from a few notes. Edit, approve, and send — in a fraction of the time." },
  { variant: "light", title: "Auto-Translation",       body: "Every newsletter is automatically translated into the reader's preferred language — ensuring every family gets the full story." },
  { variant: "blue",  title: "Open Rate Analytics",    body: "See exactly who opened your newsletter, which sections got clicks, and how engagement trends over time." },
  { variant: "teal",  title: "Mobile-Optimized",       body: "Newsletters look beautiful on every device — phone, tablet, or desktop — automatically formatted for each screen size." },
] as const;

export default function NewslettersPage() {
  return (
    <>
      <PageHero
        label="Features · Newsletters"
        title="Newsletters Your Families"
        titleHighlight="Actually Read."
        subtitle="Create beautiful, professional school newsletters in minutes with Bloomz's drag-and-drop editor, AI-assisted copy, and automatic translation into 250+ languages."
        primaryCTA={{ label: "Schedule a Demo", href: "/contact" }}
        secondaryCTA={{ label: "See Pricing", href: "/pricing" }}
        colorScheme="teal"
      />

      {/* Newsletter preview mockup */}
      <section className="section-pad bg-bloomz-light">
        <div className="max-w-2xl mx-auto">
          <RevealWrapper className="text-center mb-8">
            <span className="section-label">Newsletter Preview</span>
            <h2 className="font-quicksand font-bold text-4xl text-gray-900 mb-3">What Your Families Will See</h2>
          </RevealWrapper>
          <RevealWrapper delay={1}>
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="bg-bloomz-blue px-8 py-6 text-white text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center font-quicksand font-black text-sm">b</div>
                  <span className="font-quicksand font-bold text-lg">Oakridge Elementary</span>
                </div>
                <h3 className="font-quicksand font-bold text-2xl">May Newsletter</h3>
                <p className="text-white/70 text-sm mt-1">Week of May 20, 2025</p>
              </div>
              <div className="px-8 py-6 space-y-5">
                <div className="border-l-4 border-bloomz-blue pl-4">
                  <p className="font-quicksand font-bold text-gray-900">Principal&apos;s Note</p>
                  <p className="text-gray-600 text-sm leading-relaxed">What an incredible month it&apos;s been! Our students showed amazing growth in reading, and the Spring Science Fair was a huge success...</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { title: "Art Show",  date: "May 28" },
                    { title: "Field Day", date: "June 3" },
                  ].map((e) => (
                    <div key={e.title} className="bg-bloomz-light rounded-2xl p-4 text-center">
                      <p className="font-quicksand font-bold text-sm text-gray-800">{e.title}</p>
                      <p className="text-xs text-bloomz-teal font-semibold">{e.date}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-bloomz-coral/10 border border-bloomz-coral/20 rounded-2xl p-4">
                  <p className="font-quicksand font-bold text-sm text-gray-800">Summer Reading Challenge</p>
                  <p className="text-xs text-gray-500 mt-0.5">Sign up by June 1st at the front office</p>
                </div>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>

      <section className="section-pad bg-white">
        <RevealWrapper className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-label">Newsletter Features</span>
          <h2 className="font-quicksand font-bold text-4xl md:text-5xl text-gray-900 mb-4">Everything You Need to Create, Send & Track</h2>
        </RevealWrapper>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <RevealWrapper key={f.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <BubbleCard variant={f.variant} title={f.title} body={f.body} />
            </RevealWrapper>
          ))}
        </div>
      </section>

      <CTASection
        title="Start Sending Newsletters Families Love"
        subtitle="Bloomz newsletters take minutes to create, look professional on every device, and reach families in their own language."
        primaryLabel="Schedule a Demo"
        secondaryLabel="See All Features"
        secondaryHref="/#features"
      />
    </>
  );
}
