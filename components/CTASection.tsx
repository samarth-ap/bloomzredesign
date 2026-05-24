import Link from "next/link";

interface Props {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  note?: string;
}

export default function CTASection({
  title = "Ready to Transform Your School Community?",
  subtitle = "Join 30,000+ schools already using Bloomz to build stronger connections between educators and the families they serve.",
  primaryLabel = "Schedule a Free Demo",
  primaryHref = "/contact",
  secondaryLabel = "Request a Quote",
  secondaryHref = "/pricing",
  note = "No credit card required · Onboarding support included · ADA & CIPA compliant",
}: Props) {
  return (
    <section className="section-pad bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-bloomz-teal px-8 md:px-16 py-16 text-center text-white shadow-xl">
          {/* decorative blobs */}
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-bloomz-blue/30 blur-2xl pointer-events-none" />

          <div className="relative z-10">
            <h2 className="font-quicksand font-bold text-3xl md:text-4xl lg:text-5xl leading-tight mb-4">
              {title}
            </h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              {subtitle}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href={primaryHref} className="btn-coral btn-lg shadow-coral">
                {primaryLabel}
              </Link>
              <Link href={secondaryHref} className="btn-outline-white btn-lg">
                {secondaryLabel}
              </Link>
            </div>
            {note && (
              <p className="mt-6 text-white/50 text-sm">{note}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
