import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import RevealWrapper from "@/components/RevealWrapper";
import BubbleCard from "@/components/BubbleCard";

const languages = [
  { name: "Spanish",    native: "Español" },
  { name: "Chinese",    native: "中文" },
  { name: "French",     native: "Français" },
  { name: "German",     native: "Deutsch" },
  { name: "Portuguese", native: "Português" },
  { name: "Arabic",     native: "العربية" },
  { name: "Vietnamese", native: "Tiếng Việt" },
  { name: "Korean",     native: "한국어" },
  { name: "Russian",    native: "Русский" },
  { name: "Japanese",   native: "日本語" },
  { name: "Hindi",      native: "हिन्दी" },
  { name: "Tagalog",    native: "Tagalog" },
];

const features = [
  { variant: "blue",  title: "Full App Translation",   body: "Every screen, menu, button, and notification is translated — not just the messages. Families experience Bloomz entirely in their language." },
  { variant: "teal",  title: "Instant Translation",    body: "Translation happens automatically in real time. No delays, no extra steps — families receive messages in their language immediately." },
  { variant: "coral", title: "250+ Languages",         body: "Bloomz supports over 250 languages, including regional dialects and right-to-left scripts like Arabic and Hebrew." },
  { variant: "light", title: "Two-Way Translation",    body: "Parents can reply in their own language. Bloomz translates their response back to the teacher — true two-way communication." },
] as const;

export default function TranslationPage() {
  return (
    <>
      <PageHero
        label="Solutions · Translation"
        title="Leave No Family"
        titleHighlight="Behind."
        subtitle="Bloomz is the only school communication platform with truly immersive translation — 250+ languages, whole-app, instant, and two-way."
        primaryCTA={{ label: "Schedule a Demo", href: "/contact" }}
        secondaryCTA={{ label: "See All Features", href: "/#features" }}
        colorScheme="blue"
      />

      <section className="section-pad bg-bloomz-light">
        <div className="max-w-4xl mx-auto text-center">
          <RevealWrapper>
            <span className="section-label">Only Bloomz Can Do This</span>
            <h2 className="font-quicksand font-bold text-4xl md:text-5xl text-gray-900 mb-6">
              Most platforms translate <span className="coral-gradient-text">messages.</span><br />
              Bloomz translates <span className="gradient-text">everything.</span>
            </h2>
            <p className="text-gray-600 text-xl leading-relaxed max-w-2xl mx-auto">
              Menus, forms, notifications, portfolios, conference scheduling, newsletters — the entire Bloomz experience is available in a family&apos;s native language. That&apos;s what immersive translation means.
            </p>
          </RevealWrapper>
        </div>
      </section>

      <section className="section-pad bg-white">
        <RevealWrapper className="text-center mb-10">
          <span className="section-label">Top Languages</span>
          <h2 className="font-quicksand font-bold text-4xl text-gray-900 mb-3">250+ Languages Supported</h2>
          <p className="text-gray-500 text-lg">Including regional dialects and right-to-left scripts</p>
        </RevealWrapper>
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {languages.map((l, i) => (
            <RevealWrapper key={l.name} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <div className="bg-bloomz-light rounded-2xl p-4 text-center hover:-translate-y-1 hover:shadow-card transition-all">
                <p className="font-quicksand font-bold text-gray-800 text-sm">{l.name}</p>
                <p className="text-gray-400 text-xs mt-0.5">{l.native}</p>
              </div>
            </RevealWrapper>
          ))}
        </div>
        <p className="text-center text-bloomz-teal font-semibold mt-6 text-sm">+ 238 more languages supported</p>
      </section>

      <section className="section-pad bg-bloomz-light">
        <RevealWrapper className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-label">How It Works</span>
          <h2 className="font-quicksand font-bold text-4xl text-gray-900 mb-4">Translation That Actually Works</h2>
        </RevealWrapper>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
          {features.map((f, i) => (
            <RevealWrapper key={f.title} delay={(((i % 2) + 1) as 1 | 2)}>
              <BubbleCard variant={f.variant} title={f.title} body={f.body} />
            </RevealWrapper>
          ))}
        </div>
      </section>

      <CTASection
        title="Connect with Every Family, in Their Language"
        subtitle="Bloomz's immersive translation means no parent is ever left behind — no matter what language they speak."
        primaryLabel="See It in Action"
        primaryHref="/contact"
        secondaryLabel="Learn About Pricing"
        secondaryHref="/pricing"
      />
    </>
  );
}
