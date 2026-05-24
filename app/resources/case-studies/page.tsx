import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import RevealWrapper from "@/components/RevealWrapper";
import Link from "next/link";

const studies = [
  {
    school: "Weld County District 6",
    location: "Greeley, Colorado",
    type: "District · 25,000+ Students",
    color: "bg-bloomz-blue",
    headline: "District-wide communication unified across 30+ schools",
    challenge: "Weld County was using 5 different communication tools, leading to inconsistent messaging and disengaged families.",
    result: "After deploying Bloomz district-wide, family engagement rose 45% in the first semester and communication costs dropped significantly.",
    quote: "Bloomz gives me visibility across every school in one dashboard. It's unlike anything I've used in 20 years in education.",
    person: "Dr. James Whitfield, Superintendent",
  },
  {
    school: "Humboldt Park Elementary",
    location: "Milwaukee, Wisconsin",
    type: "School · K–8 · Title I",
    color: "bg-bloomz-teal",
    headline: "Translation feature brought Spanish-speaking families fully into the loop",
    challenge: "Over 60% of Humboldt Park families primarily spoke Spanish, making English-only communication tools ineffective.",
    result: "With Bloomz's immersive translation, parent attendance at school events increased by 38% in one year.",
    quote: "The translation feature alone made an incredible difference. Parents are finally fully engaged in their children's education.",
    person: "Maria Gonzalez, Principal",
  },
  {
    school: "Earth School",
    location: "Brooklyn, New York",
    type: "School · K–8 · Urban",
    color: "bg-bloomz-coral",
    headline: "Bliss AI saved teachers 1+ hour per week on parent communication",
    challenge: "Earth School teachers were spending too much time drafting parent messages, pulling them away from lesson planning.",
    result: "After adopting Bliss AI, teachers reported saving 1–2 hours per week — and parent satisfaction with communication jumped 52%.",
    quote: "Bliss AI saves me at least an hour every week. My parents love the newsletters and I barely lift a finger.",
    person: "Sarah Chen, 3rd Grade Teacher",
  },
  {
    school: "White River USD",
    location: "Whiteriver, Arizona",
    type: "District · Rural · Native American Community",
    color: "bg-bloomz-teal",
    headline: "Reaching a multilingual rural community with reliable communication",
    challenge: "White River USD serves a predominantly Native American community with limited internet access and multiple languages spoken at home.",
    result: "Bloomz's SMS-accessible platform and multilingual support allowed the district to reach 94% of families reliably for the first time.",
    quote: "Bloomz reached families we couldn't reach before. It's changed how our community connects with our schools.",
    person: "District Communications Director",
  },
  {
    school: "Oakridge Schools",
    location: "Muskegon, Michigan",
    type: "District · K–12",
    color: "bg-bloomz-blue",
    headline: "PBIS integration transformed school culture district-wide",
    challenge: "Oakridge wanted to implement PBIS consistently across all schools while keeping families informed of student progress.",
    result: "With Bloomz PBIS tools, discipline referrals decreased 28% in the first year while parent engagement with behavior data tripled.",
    quote: "The PBIS integration with family messaging is seamless. Families finally feel like partners in their child's growth.",
    person: "Director of Student Services",
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        label="Resources · Case Studies"
        title="Real Schools."
        titleHighlight="Real Results."
        subtitle="See how schools and districts across America are using Bloomz to transform family engagement, improve communication, and drive student success."
        colorScheme="blue"
      />

      <section className="section-pad bg-white">
        <div className="max-w-5xl mx-auto space-y-10">
          {studies.map((s) => (
            <RevealWrapper key={s.school} delay={1}>
              <div className="bg-bloomz-light rounded-3xl overflow-hidden shadow-card border border-bloomz-blue/10">
                <div className={`${s.color} px-8 py-5`}>
                  <h3 className="font-quicksand font-bold text-white text-xl">{s.school}</h3>
                  <p className="text-white/70 text-sm mt-0.5">{s.location} · {s.type}</p>
                </div>
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-quicksand font-bold text-gray-900 text-lg mb-4">{s.headline}</h4>
                    <div className="mb-4">
                      <p className="text-xs font-bold uppercase tracking-widest text-bloomz-coral mb-1">Challenge</p>
                      <p className="text-gray-600 text-sm leading-relaxed">{s.challenge}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-bloomz-teal mb-1">Result</p>
                      <p className="text-gray-600 text-sm leading-relaxed">{s.result}</p>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl p-6 flex flex-col justify-between shadow-sm">
                    <div className="text-bloomz-blue/30 font-playfair text-4xl leading-none mb-3">&ldquo;</div>
                    <p className="text-gray-700 text-sm italic leading-relaxed flex-1 mb-4">{s.quote}</p>
                    <p className="font-quicksand font-bold text-bloomz-teal text-sm">— {s.person}</p>
                  </div>
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </section>

      <section className="section-pad-sm bg-bloomz-light text-center">
        <RevealWrapper>
          <h2 className="font-quicksand font-bold text-3xl text-gray-900 mb-4">Your School Could Be Next</h2>
          <p className="text-gray-600 text-lg mb-6 max-w-xl mx-auto">Join 30,000+ schools that have transformed family engagement with Bloomz.</p>
          <Link href="/contact" className="btn-coral btn-lg">Schedule a Demo</Link>
        </RevealWrapper>
      </section>

      <CTASection />
    </>
  );
}
