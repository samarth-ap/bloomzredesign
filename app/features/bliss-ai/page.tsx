import PageHero from "@/components/PageHero";
import BubbleCard from "@/components/BubbleCard";
import CTASection from "@/components/CTASection";
import RevealWrapper from "@/components/RevealWrapper";

const useCases = [
  { variant: "blue",  title: "School Announcements",   body: "Turn three bullet points into a polished, professional school-wide announcement in under 10 seconds." },
  { variant: "coral", title: "Sensitive Parent Emails", body: "Communicate about difficult topics — attendance issues, behavior concerns — with the right tone, automatically." },
  { variant: "teal",  title: "Weekly Newsletters",     body: "Describe your week and let AI draft a beautiful, engaging newsletter your families will actually read." },
  { variant: "light", title: "Custom Forms",           body: "Describe what you need to collect and Bliss AI builds the form — permission slips, surveys, sign-ups." },
  { variant: "blue",  title: "Event Invitations",      body: "Generate exciting, on-brand event invites for field trips, fundraisers, and school celebrations." },
  { variant: "teal",  title: "Multilingual Drafting",  body: "Write once, reach everyone. AI-generated content is instantly translated into 250+ languages." },
] as const;

export default function BlissAIPage() {
  return (
    <>
      <PageHero
        label="Features · Bliss AI"
        title="Your School's AI"
        titleHighlight="Communication Assistant."
        subtitle="Bliss AI generates polished, professional parent messages, announcements, and newsletters in seconds — so you spend less time writing and more time with students."
        primaryCTA={{ label: "See It in Action", href: "/contact" }}
        secondaryCTA={{ label: "Explore Pricing", href: "/pricing" }}
        colorScheme="blue"
      />

      {/* Live demo mockup */}
      <section className="section-pad bg-bloomz-light">
        <div className="max-w-3xl mx-auto">
          <RevealWrapper className="text-center mb-10">
            <span className="section-label">Live Demo</span>
            <h2 className="font-quicksand font-bold text-4xl text-gray-900 mb-3">Watch Bliss AI Work</h2>
            <p className="text-gray-500 text-lg">Type a prompt. Get a professional message. It really is that simple.</p>
          </RevealWrapper>
          <RevealWrapper delay={1}>
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="bg-gray-50 border-b border-gray-100 px-5 py-3 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-3 text-xs font-semibold text-gray-400">Bliss AI · Bloomz</span>
                <span className="ml-auto bg-bloomz-blue/15 text-bloomz-teal text-xs font-bold px-2.5 py-0.5 rounded-full">AI POWERED</span>
              </div>
              <div className="p-6 space-y-5">
                <div className="flex gap-3 flex-row-reverse">
                  <div className="w-8 h-8 rounded-full bg-bloomz-blue flex-shrink-0 flex items-center justify-center text-white font-bold text-xs">T</div>
                  <div className="bg-bloomz-light rounded-2xl rounded-tr-sm px-4 py-3 text-sm text-gray-700 max-w-sm">
                    Write an end-of-year message thanking parents for a great school year and letting them know summer reading resources are available online.
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-bloomz-blue to-bloomz-teal flex-shrink-0 flex items-center justify-center text-white font-bold text-xs">AI</div>
                  <div className="bg-bloomz-light rounded-2xl rounded-tl-sm px-4 py-4 text-sm text-gray-700 max-w-sm leading-relaxed">
                    <strong className="text-bloomz-teal block mb-2">What a Year — Thank You, Families!</strong>
                    Dear Families,<br /><br />
                    As we wrap up an incredible school year, I want to express my deepest gratitude to each of you. Your partnership and support have made this year truly special.<br /><br />
                    To keep the learning going this summer, we&apos;ve compiled a wonderful collection of <strong>free reading resources</strong> available on our school website.<br /><br />
                    Wishing you a safe and joy-filled summer. We can&apos;t wait to see you in the fall!<br /><br />
                    With gratitude, <em>Your Bloomz Team</em>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400 pl-11">
                  <div className="w-1.5 h-1.5 bg-bloomz-green rounded-full animate-pulse" />
                  Auto-translated into 250+ languages and ready to send
                </div>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* Use Cases */}
      <section className="section-pad bg-white">
        <RevealWrapper className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-label">Use Cases</span>
          <h2 className="font-quicksand font-bold text-4xl md:text-5xl text-gray-900 mb-4">Every Type of Communication, Covered</h2>
        </RevealWrapper>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {useCases.map((u, i) => (
            <RevealWrapper key={u.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <BubbleCard variant={u.variant} title={u.title} body={u.body} />
            </RevealWrapper>
          ))}
        </div>
      </section>

      <section className="section-pad bg-bloomz-coral text-white text-center">
        <RevealWrapper>
          <div className="max-w-2xl mx-auto">
            <div className="font-quicksand font-black text-7xl mb-4">60s</div>
            <h2 className="font-quicksand font-bold text-3xl mb-4">From prompt to polished message in under 60 seconds</h2>
            <p className="text-white/80 text-lg">Teachers report saving 1+ hour per week with Bliss AI. That&apos;s 40+ hours back every school year.</p>
          </div>
        </RevealWrapper>
      </section>

      <CTASection
        title="Let AI Handle the Writing"
        subtitle="Bliss AI is included in every Bloomz plan. Start generating professional communications today."
        primaryLabel="Schedule a Demo"
        secondaryLabel="View Pricing"
      />
    </>
  );
}
