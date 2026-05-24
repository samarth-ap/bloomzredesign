import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import RevealWrapper from "@/components/RevealWrapper";

const values = [
  { title: "Community First",     desc: "Every decision we make starts with one question: does this help schools and families connect better?" },
  { title: "Equity & Access",     desc: "No family should be left out due to language barriers. Inclusion is built into every feature we build." },
  { title: "Simplicity Wins",     desc: "If a busy teacher can't use it in 30 seconds, we redesign it. Simplicity is a feature, not an afterthought." },
  { title: "Trust & Safety",      desc: "Student data is sacred. We are fully ADA, WCAG 2.0, and CIPA compliant — and we take that seriously." },
  { title: "Constant Innovation", desc: "From AI-powered messaging to immersive translation, we're always pushing what school communication can be." },
  { title: "Educator-Driven",     desc: "Our team includes former teachers, principals, and administrators. We build what educators actually need." },
];

const team = [
  { name: "Mallory Miller", role: "Director of Customer Success", initials: "MM", bg: "bg-bloomz-blue",  note: "Former principal & classroom teacher — 10+ years in K-12 education" },
  { name: "Kelly Lambeth",  role: "Customer Success Specialist",  initials: "KL", bg: "bg-bloomz-teal",  note: "20+ years experience in K-12 schools and districts" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About Bloomz"
        title="We Believe Every Family Deserves"
        titleHighlight="to Be in the Loop."
        subtitle="Founded in 2013 in Redmond, WA, Bloomz was built by a team who saw firsthand how broken school-home communication was — and decided to fix it."
        colorScheme="blue"
      />

      {/* Story */}
      <section className="section-pad bg-white">
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <RevealWrapper>
            <span className="section-label">Our Story</span>
            <h2 className="font-quicksand font-bold text-4xl text-gray-900 mb-5">
              Born from Frustration.<br />
              <span className="gradient-text">Built with Purpose.</span>
            </h2>
            <div className="space-y-4 text-gray-600 text-base leading-relaxed">
              <p>
                In 2013, our founders — parents and educators themselves — were frustrated. School communication meant juggling paper flyers, confusing websites, random email chains, and apps that only some families could use.
              </p>
              <p>
                They built Bloomz to be the one platform that could do it all — messaging, translation, behavior tracking, AI-powered content, and beautiful school websites — in a single, intuitive experience.
              </p>
              <p>
                Today, Bloomz is trusted by <strong className="text-bloomz-teal">30,000+ schools</strong> across the country, and independent research confirms what educators already know: when communication improves, student outcomes improve too.
              </p>
            </div>
          </RevealWrapper>
          <RevealWrapper delay={2}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: "2013",  label: "Founded in Redmond, WA" },
                { num: "30K+", label: "Schools trust Bloomz" },
                { num: "250+", label: "Languages supported" },
                { num: "7",    label: "Award-winning years" },
              ].map((s) => (
                <div key={s.label} className="bg-bloomz-light rounded-2xl p-6 text-center shadow-card">
                  <p className="font-quicksand font-black text-3xl gradient-text">{s.num}</p>
                  <p className="text-gray-500 text-sm mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </RevealWrapper>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad bg-bloomz-light">
        <RevealWrapper className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-label">Our Values</span>
          <h2 className="font-quicksand font-bold text-4xl text-gray-900 mb-3">What We Stand For</h2>
          <p className="text-gray-500 text-lg">These aren&apos;t just words on a wall — they&apos;re the principles behind every product decision we make.</p>
        </RevealWrapper>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map((v, i) => (
            <RevealWrapper key={v.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <div className="bg-white rounded-3xl p-7 shadow-card border border-bloomz-blue/10 hover:-translate-y-1 hover:shadow-card-hover transition-all">
                <div className="w-10 h-10 rounded-xl bg-bloomz-blue mb-4" />
                <h3 className="font-quicksand font-bold text-gray-900 text-lg mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="section-pad bg-white">
        <RevealWrapper className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-label">Our Team</span>
          <h2 className="font-quicksand font-bold text-4xl text-gray-900 mb-3">Educators Helping Educators</h2>
          <p className="text-gray-500 text-lg">Our Customer Success team isn&apos;t just trained — they&apos;ve lived it. Every person on our support team comes from K-12 education.</p>
        </RevealWrapper>
        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {team.map((m) => (
            <RevealWrapper key={m.name}>
              <div className="bg-bloomz-light rounded-3xl p-8 text-center shadow-card border border-bloomz-blue/10">
                <div className={`w-16 h-16 rounded-2xl ${m.bg} flex items-center justify-center text-white font-quicksand font-black text-xl mx-auto mb-4`}>
                  {m.initials}
                </div>
                <h3 className="font-quicksand font-bold text-gray-900 text-lg">{m.name}</h3>
                <p className="text-bloomz-teal font-semibold text-sm mt-1">{m.role}</p>
                <p className="text-gray-500 text-xs mt-2 leading-relaxed">{m.note}</p>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </section>

      {/* Awards */}
      <section className="section-pad bg-bloomz-teal text-white text-center">
        <RevealWrapper>
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-white/60 mb-3">Recognition</span>
          <h2 className="font-quicksand font-bold text-4xl mb-4">Recognized by Education&apos;s Best</h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">7 consecutive years of industry awards — because great tools speak for themselves.</p>
          <div className="flex flex-wrap gap-3 justify-center">
            {[
              "Tech & Learning 2023",
              "Back to School 2023",
              "EdTech Digest 2019–20",
              "Education Advocate 2018",
              "ADA Certified",
              "CIPA Certified",
            ].map((a) => (
              <span key={a} className="bg-white/15 border border-white/20 px-4 py-2 rounded-full text-sm font-semibold">{a}</span>
            ))}
          </div>
        </RevealWrapper>
      </section>

      <CTASection
        title="Join the Bloomz Family"
        subtitle="30,000+ schools. 250+ languages. 7 years of awards. Come see what all the excitement is about."
        primaryLabel="Schedule a Demo"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
