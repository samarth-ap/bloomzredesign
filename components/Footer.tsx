"use client";
import Link from "next/link";
import { LogoFull } from "@/components/Logo";

const cols = [
  {
    title: "Solutions",
    links: [
      { href: "/solutions/districts",   label: "Districts" },
      { href: "/solutions/schools",     label: "Schools" },
      { href: "/solutions/classrooms",  label: "Classrooms" },
      { href: "/solutions/translation", label: "Translation" },
      { href: "/solutions/pbis-sel",    label: "PBIS / SEL" },
    ],
  },
  {
    title: "Features",
    links: [
      { href: "/features/bliss-ai",    label: "Bliss AI" },
      { href: "/features/newsletters", label: "Newsletters" },
      { href: "/features/slick-sites", label: "Slick Sites" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/resources/case-studies",  label: "Case Studies" },
      { href: "/resources/testimonials",  label: "Testimonials" },
      { href: "#",                         label: "Product Guides" },
      { href: "#",                         label: "Bloomz Academy" },
      { href: "#",                         label: "Knowledge Base" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about",   label: "About Us" },
      { href: "#",        label: "Careers" },
      { href: "#",        label: "News" },
      { href: "/pricing", label: "Pricing" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

const socials = [
  { label: "X",  href: "#" },
  { label: "in", href: "#" },
  { label: "f",  href: "#" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#f5f9ff", borderTop: "1px solid rgba(14,27,42,0.07)" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-16 pb-8">

        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10 mb-14">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4 transition-opacity hover:opacity-75">
              <LogoFull iconSize={36} />
            </Link>
            <p className="text-sm leading-relaxed max-w-xs mb-5 font-montserrat" style={{ color: "rgba(13,25,41,0.48)" }}>
              All School-Home Communication, in One Place. Trusted by 30,000+ schools since 2013.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold transition-all hover:-translate-y-0.5"
                  style={{
                    background: "rgba(14,27,42,0.05)",
                    border: "1px solid rgba(14,27,42,0.1)",
                    color: "rgba(13,25,41,0.45)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "rgba(22,163,74,0.1)";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(22,163,74,0.25)";
                    (e.currentTarget as HTMLAnchorElement).style.color = "#16a34a";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "rgba(14,27,42,0.05)";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(14,27,42,0.1)";
                    (e.currentTarget as HTMLAnchorElement).style.color = "rgba(13,25,41,0.45)";
                  }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {cols.map((col) => (
            <div key={col.title}>
              <h5
                className="font-quicksand font-bold text-sm uppercase tracking-widest mb-4"
                style={{ color: "#0369a1" }}
              >
                {col.title}
              </h5>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm transition-colors font-montserrat"
                      style={{ color: "rgba(13,25,41,0.48)" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#0369a1"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(13,25,41,0.48)"; }}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ borderTop: "1px solid rgba(14,27,42,0.07)" }}
        >
          <p className="text-sm font-montserrat" style={{ color: "rgba(13,25,41,0.38)" }}>
            © 2025 Bloomz Inc. · Redmond, WA · All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {["Privacy Policy", "Terms of Service", "Accessibility"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-sm transition-colors font-montserrat"
                style={{ color: "rgba(13,25,41,0.38)" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(13,25,41,0.75)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "rgba(13,25,41,0.38)"; }}
              >
                {l}
              </a>
            ))}
            <div className="flex gap-2">
              {["ADA", "WCAG 2.0", "CIPA"].map((b) => (
                <span
                  key={b}
                  className="px-2.5 py-1 rounded-md text-xs font-semibold font-montserrat"
                  style={{
                    background: "rgba(8,145,178,0.07)",
                    border: "1px solid rgba(8,145,178,0.14)",
                    color: "rgba(3,105,161,0.7)",
                  }}
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
