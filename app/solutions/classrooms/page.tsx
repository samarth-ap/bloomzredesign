import PageHero from "@/components/PageHero";
import BubbleCard from "@/components/BubbleCard";
import CTASection from "@/components/CTASection";
import RevealWrapper from "@/components/RevealWrapper";

const features = [
  { variant: "blue",  title: "Class Messaging",        body: "Send updates, reminders, and news directly to every parent in your class — translated automatically into their preferred language." },
  { variant: "coral", title: "Student Portfolios",     body: "Capture student work, artwork, and milestones digitally. Share directly with parents who can comment and celebrate achievements." },
  { variant: "teal",  title: "AI Message Drafting",    body: "Bliss AI helps you write polished parent messages in seconds. Just describe what you need — no more staring at a blank screen." },
  { variant: "light", title: "Class Newsletters",      body: "Create beautiful weekly or monthly newsletters with a drag-and-drop editor and professionally designed templates." },
  { variant: "blue",  title: "Event Scheduling",       body: "Schedule classroom events, field trips, and parent-teacher conferences with automated reminders and easy RSVP." },
  { variant: "teal",  title: "Behavior & Grade Alerts",body: "Automatic notifications to parents for grades, attendance, and positive behavior milestones — without extra work on your end." },
] as const;

export default function ClassroomsPage() {
  return (
    <>
      <PageHero
        label="Solutions · Classrooms"
        title="Give Teachers More Time"
        titleHighlight="to Teach."
        subtitle="Bloomz handles the communication heavy lifting so teachers can focus on what matters most — their students."
        primaryCTA={{ label: "Schedule a Demo", href: "/contact" }}
        secondaryCTA={{ label: "See Features", href: "#features" }}
        colorScheme="blue"
      />

      <section id="features" className="section-pad bg-white">
        <RevealWrapper className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-label">Classroom Tools</span>
          <h2 className="font-quicksand font-bold text-4xl md:text-5xl text-gray-900 mb-4">Made for Teachers, by People Who Know Teaching</h2>
          <p className="text-gray-500 text-lg">Our entire customer success team comes from K-12 education — we built Bloomz around how teachers actually work.</p>
        </RevealWrapper>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <RevealWrapper key={f.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <BubbleCard variant={f.variant} title={f.title} body={f.body} />
            </RevealWrapper>
          ))}
        </div>
      </section>

      <section className="section-pad bg-bloomz-light">
        <div className="max-w-4xl mx-auto">
          <RevealWrapper>
            <div className="bg-bloomz-coral rounded-3xl p-10 text-white text-center shadow-xl">
              <p className="font-quicksand font-black text-6xl mb-3">1 hr</p>
              <h3 className="font-quicksand font-bold text-3xl mb-3">Saved Every Single Week</h3>
              <p className="text-white/85 text-lg leading-relaxed max-w-xl mx-auto">
                Teachers using Bliss AI report saving over an hour per week on parent communication. That&apos;s 40+ hours back per school year — time better spent on your students.
              </p>
            </div>
          </RevealWrapper>
        </div>
      </section>

      <CTASection
        title="Give Your Teachers Their Time Back"
        subtitle="Bloomz makes classroom communication effortless — so every teacher can focus on what they do best."
        primaryLabel="Try Bloomz for Free"
        secondaryLabel="Learn More"
        secondaryHref="/#features"
      />
    </>
  );
}
