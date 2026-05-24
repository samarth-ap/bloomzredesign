"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoFull } from "@/components/Logo";

const solutions = [
  { href: "/solutions/districts",   label: "Districts",   desc: "District-wide communication" },
  { href: "/solutions/schools",     label: "Schools",     desc: "School-level tools" },
  { href: "/solutions/classrooms",  label: "Classrooms",  desc: "Teacher & classroom tools" },
  { href: "/solutions/translation", label: "Translation", desc: "250+ language support" },
  { href: "/solutions/pbis-sel",    label: "PBIS / SEL",  desc: "Behavior & wellness tools" },
];
const features = [
  { href: "/features/bliss-ai",    label: "Bliss AI",    desc: "AI-powered messaging" },
  { href: "/features/newsletters", label: "Newsletters", desc: "Drag-and-drop creator" },
  { href: "/features/slick-sites", label: "Slick Sites", desc: "Branded school websites" },
];
const resources = [
  { href: "/resources/case-studies",  label: "Case Studies" },
  { href: "/resources/testimonials",  label: "Testimonials" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobile] = useState(false);
  const [openDrop, setOpenDrop] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMobile(false); }, [pathname]);

  const chevron = (name: string) => (
    <svg
      className={`w-3.5 h-3.5 transition-transform ${openDrop === name ? "rotate-180" : ""}`}
      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7"/>
    </svg>
  );

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3 border-b" : "bg-transparent py-5"
      }`}
      style={scrolled ? {
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(24px) saturate(180%)",
        WebkitBackdropFilter: "blur(24px) saturate(180%)",
        borderColor: "rgba(14,27,42,0.07)",
        boxShadow: "0 1px 0 rgba(14,27,42,0.04), 0 4px 24px rgba(0,0,60,0.06)",
      } : {}}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="group transition-opacity hover:opacity-80">
          <LogoFull iconSize={36} shadow />
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-1">

          {/* Solutions dropdown */}
          <div className="relative" onMouseEnter={() => setOpenDrop("solutions")} onMouseLeave={() => setOpenDrop(null)}>
            <button className="flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-xl transition-all text-slate-600 hover:text-slate-900 hover:bg-slate-50">
              Solutions {chevron("solutions")}
            </button>
            {openDrop === "solutions" && (
              <div
                className="absolute top-full left-0 mt-1 w-60 rounded-2xl py-2 animate-fade-in"
                style={{
                  background: "rgba(255,255,255,0.97)",
                  backdropFilter: "blur(24px)",
                  border: "1px solid rgba(14,27,42,0.07)",
                  boxShadow: "0 4px 24px rgba(0,0,60,0.1), 0 1px 4px rgba(0,0,0,0.04)",
                }}
              >
                {solutions.map((s) => (
                  <Link key={s.href} href={s.href} className="flex flex-col px-4 py-3 transition-colors rounded-xl mx-1 hover:bg-slate-50">
                    <span className="text-sm font-semibold text-slate-800">{s.label}</span>
                    <span className="text-xs mt-0.5 text-slate-400">{s.desc}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Features dropdown */}
          <div className="relative" onMouseEnter={() => setOpenDrop("features")} onMouseLeave={() => setOpenDrop(null)}>
            <button className="flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-xl transition-all text-slate-600 hover:text-slate-900 hover:bg-slate-50">
              Features {chevron("features")}
            </button>
            {openDrop === "features" && (
              <div
                className="absolute top-full left-0 mt-1 w-52 rounded-2xl py-2 animate-fade-in"
                style={{
                  background: "rgba(255,255,255,0.97)",
                  backdropFilter: "blur(24px)",
                  border: "1px solid rgba(14,27,42,0.07)",
                  boxShadow: "0 4px 24px rgba(0,0,60,0.1), 0 1px 4px rgba(0,0,0,0.04)",
                }}
              >
                {features.map((f) => (
                  <Link key={f.href} href={f.href} className="flex flex-col px-4 py-3 transition-colors rounded-xl mx-1 hover:bg-slate-50">
                    <span className="text-sm font-semibold text-slate-800">{f.label}</span>
                    <span className="text-xs mt-0.5 text-slate-400">{f.desc}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Resources dropdown */}
          <div className="relative" onMouseEnter={() => setOpenDrop("resources")} onMouseLeave={() => setOpenDrop(null)}>
            <button className="flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-xl transition-all text-slate-600 hover:text-slate-900 hover:bg-slate-50">
              Resources {chevron("resources")}
            </button>
            {openDrop === "resources" && (
              <div
                className="absolute top-full left-0 mt-1 w-44 rounded-2xl py-2 animate-fade-in"
                style={{
                  background: "rgba(255,255,255,0.97)",
                  backdropFilter: "blur(24px)",
                  border: "1px solid rgba(14,27,42,0.07)",
                  boxShadow: "0 4px 24px rgba(0,0,60,0.1), 0 1px 4px rgba(0,0,0,0.04)",
                }}
              >
                {resources.map((r) => (
                  <Link key={r.href} href={r.href} className="block px-4 py-3 text-sm font-semibold transition-colors rounded-xl mx-1 text-slate-800 hover:bg-slate-50">
                    {r.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/pricing" className="px-4 py-2 text-sm font-semibold rounded-xl transition-all text-slate-600 hover:text-slate-900 hover:bg-slate-50">Pricing</Link>
          <Link href="/about"   className="px-4 py-2 text-sm font-semibold rounded-xl transition-all text-slate-600 hover:text-slate-900 hover:bg-slate-50">About</Link>
        </div>

        {/* CTAs */}
        <div className="hidden lg:flex items-center gap-3">
          <Link href="#" className="text-sm font-semibold transition-colors px-3 py-2 text-slate-500 hover:text-slate-900">
            Log In
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-quicksand font-bold text-sm transition-all hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(135deg, #4be39a, #7ceeff)",
              color: "#0d1929",
              boxShadow: "0 0 16px rgba(75,227,154,0.3), 0 0 32px rgba(124,238,255,0.1)",
            }}
          >
            Get a Demo
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobile(!mobileOpen)}
          className="lg:hidden p-2 rounded-xl transition-colors hover:bg-slate-100"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`block h-0.5 rounded transition-all bg-slate-700 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block h-0.5 rounded transition-all bg-slate-700 ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 rounded transition-all bg-slate-700 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="lg:hidden px-6 py-4 space-y-1 border-t"
          style={{
            background: "rgba(255,255,255,0.97)",
            backdropFilter: "blur(24px)",
            borderColor: "rgba(14,27,42,0.07)",
            boxShadow: "0 8px 24px rgba(0,0,60,0.08)",
          }}
        >
          <p className="text-xs font-bold uppercase tracking-widest mb-2 text-teal-600">Solutions</p>
          {solutions.map((s) => (
            <Link key={s.href} href={s.href} onClick={() => setMobile(false)} className="block py-2 text-sm text-slate-600 hover:text-teal-600">{s.label}</Link>
          ))}
          <p className="text-xs font-bold uppercase tracking-widest mt-3 mb-2 text-teal-600">Features</p>
          {features.map((f) => (
            <Link key={f.href} href={f.href} onClick={() => setMobile(false)} className="block py-2 text-sm text-slate-600 hover:text-teal-600">{f.label}</Link>
          ))}
          <p className="text-xs font-bold uppercase tracking-widest mt-3 mb-2 text-teal-600">Resources</p>
          {resources.map((r) => (
            <Link key={r.href} href={r.href} onClick={() => setMobile(false)} className="block py-2 text-sm text-slate-600 hover:text-teal-600">{r.label}</Link>
          ))}
          <div className="pt-4 flex flex-col gap-3" style={{ borderTop: "1px solid rgba(14,27,42,0.07)" }}>
            <Link href="/pricing" onClick={() => setMobile(false)} className="text-sm font-semibold text-slate-600 hover:text-teal-600">Pricing</Link>
            <Link href="/about"   onClick={() => setMobile(false)} className="text-sm font-semibold text-slate-600 hover:text-teal-600">About</Link>
            <Link
              href="/contact"
              onClick={() => setMobile(false)}
              className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 rounded-full font-quicksand font-bold text-sm"
              style={{
                background: "linear-gradient(135deg, #4be39a, #7ceeff)",
                color: "#0d1929",
                boxShadow: "0 0 16px rgba(75,227,154,0.25)",
              }}
            >
              Get a Demo
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
