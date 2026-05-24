import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import RevealWrapper from "@/components/RevealWrapper";

const testimonials = [
  { name: "Maria Gonzalez",      role: "Principal",          school: "Humboldt Park Elementary, Milwaukee WI", initials: "MG", color: "bg-bloomz-blue",  stars: 5, quote: "Bloomz completely transformed how we communicate with our families. The translation feature alone has made an incredible difference for our Spanish-speaking community — parents are finally fully engaged in their children's education." },
  { name: "Dr. James Whitfield", role: "Superintendent",     school: "Weld County District 6, Greeley CO",      initials: "JW", color: "bg-bloomz-teal",  stars: 5, quote: "As a superintendent, I need to see what's happening across every school. Bloomz gives me that visibility in one dashboard. The admin reporting is unlike anything else I've used in 20 years in education." },
  { name: "Sarah Chen",          role: "3rd Grade Teacher",  school: "Earth School, Brooklyn NY",               initials: "SC", color: "bg-bloomz-coral", stars: 5, quote: "The Bliss AI feature saves me at least an hour every week. I just type what I want to communicate and it writes a beautiful message. My parents love the newsletters and I barely have to lift a finger." },
  { name: "David Park",          role: "Assistant Principal", school: "Oakridge Elementary, Muskegon MI",        initials: "DP", color: "bg-bloomz-blue",  stars: 5, quote: "Our parent conference scheduling used to be a nightmare — 300 paper slips, dozens of phone calls. Bloomz made it completely automated. Parents book online, get reminders in their language, and show up. It's a game changer." },
  { name: "Rosa Hernandez",      role: "Parent",             school: "White River USD, Arizona",                initials: "RH", color: "bg-bloomz-teal",  stars: 5, quote: "Before Bloomz, I missed so many school updates because they were only in English. Now I get everything in Spanish right on my phone. I feel like I'm finally part of my daughter's school community." },
  { name: "Thomas Wright",       role: "IT Director",        school: "Greeley-Evans District, CO",              initials: "TW", color: "bg-bloomz-coral", stars: 5, quote: "The integration with PowerSchool was seamless. Our IT team had everything configured in a day. And the CIPA and ADA compliance out of the box made our district counsel very happy." },
  { name: "Jennifer Moss",       role: "2nd Grade Teacher",  school: "Humboldt Park Elementary, Milwaukee WI",  initials: "JM", color: "bg-bloomz-teal",  stars: 5, quote: "I love the student portfolio feature. I snap a photo of a student's artwork and parents see it instantly on their phones. The reactions and comments from families bring so much joy to my classroom." },
  { name: "Carlos Rivera",       role: "Parent",             school: "Earth School, Brooklyn NY",               initials: "CR", color: "bg-bloomz-blue",  stars: 5, quote: "My son's teacher sends weekly newsletters through Bloomz and they are so beautifully made. I actually read every single one. It makes me feel connected to what's happening in the classroom every day." },
  { name: "Mallory Torres",      role: "School Counselor",   school: "Oakridge Schools, Michigan",              initials: "MT", color: "bg-bloomz-coral", stars: 5, quote: "The PBIS and SEL tools have been transformative for us. Families can see their child's positive behavior points and it creates so many great conversations at home that extend into the school day." },
];

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        label="Resources · Testimonials"
        title="Hear From the People"
        titleHighlight="Who Use It Every Day."
        subtitle="Teachers, principals, superintendents, and parents across America share how Bloomz has changed the way their school communities communicate."
        colorScheme="teal"
      />

      <section className="section-pad bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <RevealWrapper key={t.name} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <div className="bg-bloomz-light rounded-3xl p-7 flex flex-col h-full hover:-translate-y-2 hover:shadow-card-hover shadow-card transition-all duration-300 border border-bloomz-blue/10">
                <div className="text-bloomz-blue/30 font-playfair text-5xl leading-none mb-3">&ldquo;</div>
                <div className="text-yellow-400 text-sm mb-3">{"★".repeat(t.stars)}</div>
                <p className="text-gray-700 text-sm leading-relaxed italic flex-1 mb-5">{t.quote}</p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white font-quicksand font-bold text-sm flex-shrink-0`}>
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-quicksand font-bold text-gray-900 text-sm">{t.name}</p>
                    <p className="text-bloomz-teal text-xs font-semibold">{t.role}</p>
                    <p className="text-gray-400 text-xs">{t.school}</p>
                  </div>
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </section>

      <section className="section-pad-sm bg-bloomz-light">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          {[
            { stat: "4.9 / 5",  label: "Average rating across all user reviews" },
            { stat: "30,000+",  label: "Schools with active Bloomz users" },
            { stat: "7 Years",  label: "Consecutive award-winning platform" },
          ].map((s) => (
            <RevealWrapper key={s.label}>
              <div className="bg-white rounded-2xl py-6 px-5 shadow-card">
                <p className="font-quicksand font-black text-3xl gradient-text">{s.stat}</p>
                <p className="text-gray-500 text-sm mt-1">{s.label}</p>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </section>

      <CTASection
        title="Join Thousands of Happy Educators"
        subtitle="See why teachers, principals, and districts across America choose Bloomz for school-home communication."
        primaryLabel="Schedule a Demo"
        secondaryLabel="Read Case Studies"
        secondaryHref="/resources/case-studies"
      />
    </>
  );
}
