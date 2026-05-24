import PageHero from "@/components/PageHero";
import BubbleCard from "@/components/BubbleCard";
import CTASection from "@/components/CTASection";
import RevealWrapper from "@/components/RevealWrapper";

const features = [
  { variant: "blue",  title: "School-Wide Announcements", body: "Push important updates to every family in your school instantly. Emergency alerts, events, and news — all in one tap." },
  { variant: "coral", title: "Event Management",          body: "Create and manage school events with RSVP tracking, automated reminders, and multilingual confirmations." },
  { variant: "teal",  title: "Attendance & Grade Alerts", body: "Auto-notices keep families informed the moment an attendance issue or grade change occurs — no manual outreach needed." },
  { variant: "light", title: "Parent Engagement",         body: "Boost family participation with targeted messaging, surveys, and volunteer coordination — all from one dashboard." },
  { variant: "blue",  title: "Slick Sites Integration",   body: "Launch a beautiful, branded school website directly connected to your Bloomz platform in minutes." },
  { variant: "teal",  title: "Staff Communication",       body: "Keep teachers and staff aligned with internal messaging, announcements, and group chats within the same platform." },
] as const;

export default function SchoolsPage() {
  return (
    <>
      <PageHero
        label="Solutions · Schools"
        title="Everything Your School Needs"
        titleHighlight="to Stay Connected."
        subtitle="Give school administrators a single, powerful hub to communicate with teachers, staff, and every family — in their language."
        primaryCTA={{ label: "Schedule a Demo", href: "/contact" }}
        secondaryCTA={{ label: "Explore Features", href: "#features" }}
        colorScheme="teal"
      />

      <section id="features" className="section-pad bg-white">
        <RevealWrapper className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-label">School-Level Tools</span>
          <h2 className="font-quicksand font-bold text-4xl md:text-5xl text-gray-900 mb-4">Built for School Admins</h2>
          <p className="text-gray-500 text-lg">From daily announcements to emergency alerts — every communication need covered.</p>
        </RevealWrapper>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <RevealWrapper key={f.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
              <BubbleCard variant={f.variant} title={f.title} body={f.body} />
            </RevealWrapper>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="section-pad bg-bloomz-light">
        <RevealWrapper className="text-center max-w-2xl mx-auto mb-12">
          <span className="section-label">How It Works</span>
          <h2 className="font-quicksand font-bold text-4xl text-gray-900 mb-4">Up and Running in Days, Not Months</h2>
        </RevealWrapper>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { step: "01", title: "Onboard Your School",  desc: "Our dedicated Customer Success team — former educators themselves — guides your setup and staff training." },
            { step: "02", title: "Invite Families",      desc: "Parents receive a simple invite link. No app required — they can engage via SMS, email, or the app." },
            { step: "03", title: "Start Communicating",  desc: "Send your first announcement, auto-translated into every parent's language, in under 5 minutes." },
          ].map((s) => (
            <RevealWrapper key={s.step}>
              <div className="bg-white rounded-3xl p-7 shadow-card text-center">
                <div className="w-12 h-12 rounded-2xl bg-bloomz-blue flex items-center justify-center text-white font-quicksand font-black text-lg mx-auto mb-4">{s.step}</div>
                <h3 className="font-quicksand font-bold text-gray-900 text-lg mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </section>

      <CTASection
        title="Transform Your School Community"
        subtitle="See why 30,000+ schools trust Bloomz to keep every family informed, engaged, and connected."
        primaryLabel="Get a School Demo"
        secondaryLabel="Request a Quote"
      />
    </>
  );
}
