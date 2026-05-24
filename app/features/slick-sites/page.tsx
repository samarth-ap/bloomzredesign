import PageHero from "@/components/PageHero";
import BubbleCard from "@/components/BubbleCard";
import CTASection from "@/components/CTASection";
import RevealWrapper from "@/components/RevealWrapper";

const features = [
  { variant: "blue",  title: "Launch in Minutes",   body: "No developers required. Go from zero to a fully branded, live school website in under an hour with our setup wizard." },
  { variant: "coral", title: "Fully Branded",       body: "Your school's colors, logo, mascot, and identity — built in automatically. Every page looks unmistakably yours." },
  { variant: "teal",  title: "Bloomz-Connected",    body: "Your website and Bloomz platform are seamlessly integrated. News, events, and announcements publish to both simultaneously." },
  { variant: "light", title: "Mobile-First Design", body: "Every Slick Site is responsive and optimized for phones. Parents find what they need in seconds, on any device." },
  { variant: "blue",  title: "ADA Compliant",       body: "All Slick Sites meet ADA and WCAG 2.0 accessibility standards, ensuring every family member can access your content." },
  { variant: "teal",  title: "Multilingual Pages",  body: "Site visitors can view your entire school website in their preferred language, powered by Bloomz's immersive translation engine." },
] as const;

export default function SlickSitesPage() {
  return (
    <>
      <PageHero
        label="Features · Slick Sites"
        title="Your School Website,"
        titleHighlight="Beautifully Simple."
        subtitle="Slick Sites gives every school a professional, branded, ADA-compliant website — fully integrated with Bloomz — without needing a single line of code."
        primaryCTA={{ label: "See a Demo", href: "/contact" }}
        secondaryCTA={{ label: "View Pricing", href: "/pricing" }}
        colorScheme="blue"
      />

      {/* Site mockup */}
      <section className="section-pad bg-bloomz-light">
        <div className="max-w-3xl mx-auto">
          <RevealWrapper className="text-center mb-10">
            <span className="section-label">Example Site</span>
            <h2 className="font-quicksand font-bold text-4xl text-gray-900 mb-3">What a Slick Site Looks Like</h2>
          </RevealWrapper>
          <RevealWrapper delay={1}>
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              {/* Browser bar */}
              <div className="bg-gray-100 border-b border-gray-200 px-4 py-3 flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 bg-white rounded-lg px-3 py-1 text-xs text-gray-400 font-mono">www.oakridgeelementary.edu</div>
              </div>
              {/* School site header */}
              <div className="bg-bloomz-teal px-8 py-5 flex items-center justify-between">
                <div>
                  <p className="font-quicksand font-bold text-white text-base">Oakridge Elementary</p>
                  <p className="text-white/60 text-xs">Home of the Eagles</p>
                </div>
                <div className="hidden md:flex gap-5 text-white/80 text-xs font-semibold">
                  <span>About</span><span>Academics</span><span>Events</span><span className="text-white">Contact</span>
                </div>
              </div>
              {/* Hero */}
              <div className="bg-bloomz-light px-8 py-8 text-center">
                <h3 className="font-quicksand font-bold text-2xl text-gray-900 mb-2">Welcome to Oakridge Elementary</h3>
                <p className="text-gray-500 text-sm mb-4">Where every student soars to new heights</p>
                <div className="flex gap-3 justify-center">
                  <div className="bg-bloomz-coral text-white text-xs font-bold px-4 py-2 rounded-full">Enroll Now</div>
                  <div className="border border-bloomz-teal text-bloomz-teal text-xs font-bold px-4 py-2 rounded-full">View Events</div>
                </div>
              </div>
              {/* Quick cards */}
              <div className="px-8 pb-6 grid grid-cols-3 gap-3">
                {["Upcoming Events", "Latest News", "Contact Us"].map((label) => (
                  <div key={label} className="bg-bloomz-light rounded-2xl p-4 text-center">
                    <p className="text-xs font-semibold text-gray-700">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>

      <section className="section-pad bg-white">
        <RevealWrapper className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-label">Why Slick Sites</span>
          <h2 className="font-quicksand font-bold text-4xl md:text-5xl text-gray-900 mb-4">Everything a School Website Should Be</h2>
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
        title="Launch Your School Website Today"
        subtitle="Slick Sites is included with select Bloomz plans. Get a professional, connected school website without the hassle."
        primaryLabel="Schedule a Demo"
        secondaryLabel="See Pricing"
      />
    </>
  );
}
