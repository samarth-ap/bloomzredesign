import Link from "next/link";

type ColorScheme = "blue" | "teal" | "coral";

interface Props {
  label?: string;
  title: string;
  titleHighlight?: string;
  subtitle: string;
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  colorScheme?: ColorScheme;
  icon?: string;
}

const schemeMap: Record<ColorScheme, { bg: string; badge: string; accent: string }> = {
  blue:  { bg: "from-bloomz-light via-white to-white", badge: "bg-bloomz-blue/20 text-bloomz-teal",  accent: "text-bloomz-teal" },
  teal:  { bg: "from-bloomz-light via-white to-white", badge: "bg-bloomz-teal/15 text-bloomz-teal",  accent: "text-bloomz-teal" },
  coral: { bg: "from-red-50 via-white to-white",       badge: "bg-bloomz-coral/15 text-bloomz-coral", accent: "text-bloomz-coral" },
};

export default function PageHero({
  label,
  title,
  titleHighlight,
  subtitle,
  primaryCTA,
  secondaryCTA,
  colorScheme = "blue",
  icon,
}: Props) {
  const s = schemeMap[colorScheme];
  return (
    <section className={`bg-gradient-to-b ${s.bg} pt-32 pb-20 px-6 md:px-12 lg:px-20`}>
      <div className="max-w-4xl mx-auto text-center">
        {(label || icon) && (
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-5 ${s.badge}`}>
            {icon && <span>{icon}</span>}
            {label && <span>{label}</span>}
          </div>
        )}
        <h1 className="font-quicksand font-bold text-4xl md:text-5xl lg:text-6xl text-gray-900 leading-tight mb-5">
          {title}{" "}
          {titleHighlight && (
            <span className={`${s.accent}`}>{titleHighlight}</span>
          )}
        </h1>
        <p className="text-gray-600 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-8">
          {subtitle}
        </p>
        {(primaryCTA || secondaryCTA) && (
          <div className="flex flex-wrap gap-4 justify-center">
            {primaryCTA && (
              <Link href={primaryCTA.href} className="btn-coral btn-lg">
                {primaryCTA.label}
              </Link>
            )}
            {secondaryCTA && (
              <Link href={secondaryCTA.href} className="btn-outline btn-lg">
                {secondaryCTA.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
