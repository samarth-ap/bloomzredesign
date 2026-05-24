import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import RevealWrapper from "@/components/RevealWrapper";
import Link from "next/link";

const plans = [
  {
    name: "Classroom",
    price: "Free",
    period: "",
    color: "border-bloomz-blue/30",
    headerBg: "bg-bloomz-light",
    headerText: "text-bloomz-teal",
    badge: null,
    desc: "Perfect for individual teachers who want to improve family communication.",
    cta: { label: "Get Started Free", href: "/contact", style: "btn-outline" },
    features: [
      "Classroom messaging",
      "Student portfolios",
      "Basic newsletters",
      "Translation (limited languages)",
      "iOS & Android app",
      "Email support",
    ],
  },
  {
    name: "School",
    price: "Contact Us",
    period: "per school / year",
    color: "border-bloomz-blue ring-2 ring-bloomz-blue",
    headerBg: "bg-bloomz-blue",
    headerText: "text-white",
    badge: "Most Popular",
    desc: "Everything a school needs to connect every teacher and every family.",
    cta: { label: "Request a Quote", href: "/contact", style: "btn-coral" },
    features: [
      "Everything in Classroom, plus:",
      "School-wide announcements",
      "Parent conferences",
      "Auto notices (attendance, grades)",
      "Bliss AI assistant",
      "PBIS / SEL tools",
      "Immersive translation (250+ languages)",
      "Admin reports & analytics",
      "Priority support",
      "Onboarding & training",
    ],
  },
  {
    name: "District",
    price: "Custom",
    period: "per district / year",
    color: "border-bloomz-teal/30",
    headerBg: "bg-bloomz-teal",
    headerText: "text-white",
    badge: null,
    desc: "Enterprise-grade tools for district leaders managing multiple schools.",
    cta: { label: "Contact Sales", href: "/contact", style: "btn-blue" },
    features: [
      "Everything in School, plus:",
      "District-wide broadcasts",
      "Multi-school dashboards",
      "Slick Sites (school websites)",
      "Custom branding",
      "SSO & SIS integrations",
      "Dedicated Customer Success Manager",
      "Custom reporting & exports",
      "SLA guarantees",
      "Board-ready analytics",
    ],
  },
];

const faqs = [
  { q: "Is there a free trial?", a: "Yes! The Classroom plan is free forever for individual teachers. For School and District plans, we offer a 30-day pilot program so you can see the impact before committing." },
  { q: "How long does setup take?", a: "Most schools are fully up and running within 1–2 weeks. Our Customer Success team — all former educators — guides you through every step." },
  { q: "Does Bloomz integrate with our SIS?", a: "Yes. Bloomz integrates with all major Student Information Systems including PowerSchool, Infinite Campus, Skyward, Clever, and more." },
  { q: "What languages are supported?", a: "Bloomz supports immersive translation in 250+ languages — the entire app interface, not just messages." },
  { q: "Is Bloomz ADA and CIPA compliant?", a: "Absolutely. Bloomz is fully ADA, WCAG 2.0, and CIPA compliant. We are also an approved vendor in numerous education consortiums." },
  { q: "Can we pilot Bloomz in one school first?", a: "Yes. Many districts start with one or two pilot schools and then roll out district-wide. We support phased implementations." },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        label="Pricing"
        title="Simple, Transparent"
        titleHighlight="Pricing."
        subtitle="Whether you're a single teacher or a large district, there's a Bloomz plan designed for your needs and budget."
        colorScheme="blue"
      />

      {/* Plans */}
      <section className="section-pad bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <RevealWrapper key={plan.name} delay={(i + 1) as 1 | 2 | 3}>
              <div className={`rounded-3xl border-2 ${plan.color} overflow-hidden flex flex-col h-full shadow-card`}>
                <div className={`${plan.headerBg} px-7 py-6 relative`}>
                  {plan.badge && (
                    <span className="absolute top-4 right-4 bg-bloomz-coral text-white text-xs font-bold px-3 py-1 rounded-full">{plan.badge}</span>
                  )}
                  <p className={`font-quicksand font-bold text-lg ${plan.headerText}`}>{plan.name}</p>
                  <div className="mt-2 flex items-end gap-1">
                    <span className={`font-quicksand font-black text-3xl ${plan.headerText}`}>{plan.price}</span>
                    {plan.period && <span className={`text-sm pb-0.5 opacity-70 ${plan.headerText}`}>{plan.period}</span>}
                  </div>
                  <p className={`text-sm mt-2 opacity-75 ${plan.headerText}`}>{plan.desc}</p>
                </div>
                <div className="px-7 py-6 flex-1 flex flex-col">
                  <ul className="space-y-3 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className={`flex items-start gap-2.5 text-sm ${f.includes(":") ? "font-bold text-gray-900 mt-2" : "text-gray-600"}`}>
                        {!f.includes(":") && (
                          <svg className="w-4 h-4 text-bloomz-teal flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
                          </svg>
                        )}
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href={plan.cta.href} className={`${plan.cta.style} mt-6 w-full justify-center text-center`}>
                    {plan.cta.label}
                  </Link>
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>

        <RevealWrapper className="text-center mt-12">
          <div className="max-w-2xl mx-auto bg-bloomz-light rounded-2xl p-6 border border-bloomz-blue/15">
            <p className="text-sm text-gray-600 leading-relaxed">
              <strong className="text-bloomz-teal">Award-winning 7 years running.</strong> Independent research across 203 schools found a <strong>30% improvement in school performance</strong> with Bloomz. Any investment in Bloomz pays for itself.
            </p>
          </div>
        </RevealWrapper>
      </section>

      {/* FAQs */}
      <section className="section-pad bg-bloomz-light">
        <RevealWrapper className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-label">FAQs</span>
          <h2 className="font-quicksand font-bold text-4xl text-gray-900 mb-3">Frequently Asked Questions</h2>
        </RevealWrapper>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, i) => (
            <RevealWrapper key={faq.q} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <div className="bg-white rounded-2xl p-6 shadow-card border border-bloomz-blue/10">
                <h3 className="font-quicksand font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </section>

      <CTASection
        title="Not Sure Which Plan Is Right for You?"
        subtitle="Our team — all former educators — will help you find the perfect fit. No pushy sales tactics, just honest guidance."
        primaryLabel="Talk to Our Team"
        primaryHref="/contact"
        secondaryLabel="Download Pricing Guide"
        secondaryHref="#"
      />
    </>
  );
}
