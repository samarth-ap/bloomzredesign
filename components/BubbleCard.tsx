import { ReactNode } from "react";

type Variant = "light" | "blue" | "teal" | "coral" | "green";

interface Props {
  variant?: Variant;
  icon?: string;
  title: string;
  body: string;
  className?: string;
  children?: ReactNode;
}

const variantMap: Record<Variant, { bg: string; heading: string; text: string }> = {
  light: { bg: "bg-bloomz-light",  heading: "text-bloomz-teal",  text: "text-gray-700" },
  blue:  { bg: "bg-bloomz-blue",   heading: "text-white",        text: "text-white/90" },
  teal:  { bg: "bg-bloomz-teal",   heading: "text-white",        text: "text-white/90" },
  coral: { bg: "bg-bloomz-coral",  heading: "text-white",        text: "text-white/90" },
  green: { bg: "bg-bloomz-green",  heading: "text-white",        text: "text-white/90" },
};

export default function BubbleCard({
  variant = "light",
  icon,
  title,
  body,
  className = "",
  children,
}: Props) {
  const { bg, heading, text } = variantMap[variant];
  return (
    <div
      className={`${bg} rounded-3xl p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-card-hover shadow-card ${className}`}
    >
      {icon && <div className="text-3xl mb-4">{icon}</div>}
      <h3 className={`font-quicksand font-bold text-lg mb-3 ${heading}`}>{title}</h3>
      <p className={`text-sm leading-relaxed ${text}`}>{body}</p>
      {children}
    </div>
  );
}
