"use client";
import { useState } from "react";
import PageHero from "@/components/PageHero";
import RevealWrapper from "@/components/RevealWrapper";

const roles = ["Teacher", "School Administrator", "District Administrator", "IT Director", "Parent", "Other"];
const schoolSizes = ["1–5 schools", "6–20 schools", "21–50 schools", "50+ schools"];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", school: "", role: "", size: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHero
        label="Contact Us"
        title="Let's Find the Right"
        titleHighlight="Plan for Your School."
        subtitle="Our team — all former educators — will help you figure out exactly what you need. No pushy sales calls, just honest conversation."
        colorScheme="teal"
      />

      <section className="section-pad bg-bloomz-light">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Form */}
          <RevealWrapper>
            <div className="bg-white rounded-3xl shadow-xl p-8 border border-bloomz-blue/10">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-2xl bg-bloomz-teal mx-auto mb-5 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-quicksand font-bold text-2xl text-gray-900 mb-3">You&apos;re on the list!</h3>
                  <p className="text-gray-600 text-base leading-relaxed max-w-xs mx-auto">
                    A member of our team (a real former educator) will reach out within 1 business day to schedule your demo.
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="font-quicksand font-bold text-2xl text-gray-900 mb-1">Schedule a Demo</h2>
                  <p className="text-gray-500 text-sm mb-6">Fill out the form and we&apos;ll be in touch within 1 business day.</p>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Full Name *</label>
                        <input required name="name" value={form.name} onChange={handleChange}
                          placeholder="Jane Smith"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-bloomz-blue focus:ring-2 focus:ring-bloomz-blue/20 transition-all" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Work Email *</label>
                        <input required name="email" type="email" value={form.email} onChange={handleChange}
                          placeholder="jane@school.edu"
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-bloomz-blue focus:ring-2 focus:ring-bloomz-blue/20 transition-all" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">School / District Name *</label>
                      <input required name="school" value={form.school} onChange={handleChange}
                        placeholder="Oakridge Elementary"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-bloomz-blue focus:ring-2 focus:ring-bloomz-blue/20 transition-all" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Your Role</label>
                        <select name="role" value={form.role} onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 focus:outline-none focus:border-bloomz-blue focus:ring-2 focus:ring-bloomz-blue/20 transition-all">
                          <option value="">Select a role…</option>
                          {roles.map((r) => <option key={r} value={r}>{r}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Organization Size</label>
                        <select name="size" value={form.size} onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-600 focus:outline-none focus:border-bloomz-blue focus:ring-2 focus:ring-bloomz-blue/20 transition-all">
                          <option value="">Select size…</option>
                          {schoolSizes.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1.5 uppercase tracking-wide">Tell Us About Your Needs</label>
                      <textarea name="message" value={form.message} onChange={handleChange} rows={4}
                        placeholder="What communication challenges are you trying to solve?"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm resize-none focus:outline-none focus:border-bloomz-blue focus:ring-2 focus:ring-bloomz-blue/20 transition-all" />
                    </div>
                    <button type="submit" className="btn-coral w-full justify-center text-base py-3.5 rounded-xl">
                      Request My Demo
                    </button>
                    <p className="text-center text-gray-400 text-xs">No credit card · No commitment · Response within 1 business day</p>
                  </form>
                </>
              )}
            </div>
          </RevealWrapper>

          {/* Info */}
          <RevealWrapper delay={2}>
            <div className="space-y-6">
              <div>
                <span className="section-label">Why Talk to Us?</span>
                <h3 className="font-quicksand font-bold text-3xl text-gray-900 mb-4">We&apos;re Educators, Not Salespeople</h3>
                <p className="text-gray-600 leading-relaxed">Our entire Customer Success team comes from K-12 education. When you talk to us, you&apos;re talking to someone who has stood in front of a classroom, managed a school, or run a district. We get it.</p>
              </div>

              {[
                { title: "1-on-1 Demo",       desc: "A personalized demo tailored to your school's specific needs and challenges — not a scripted sales pitch." },
                { title: "Expert Onboarding", desc: "Our team guides you through every step of setup, training, and launch — at your pace." },
                { title: "Real Support",      desc: "Ongoing support from people who understand education — not generic tech support." },
              ].map((item) => (
                <div key={item.title} className="bg-white rounded-2xl p-5 shadow-card border border-bloomz-blue/10 flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-bloomz-blue flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-quicksand font-bold text-gray-900 text-sm">{item.title}</p>
                    <p className="text-gray-500 text-sm mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}

              <div className="bg-bloomz-teal rounded-2xl p-6 text-white">
                <p className="font-quicksand font-bold text-lg mb-1">Also Available</p>
                <p className="text-white/80 text-sm mb-4">Knowledge Base &amp; Training Academy</p>
                <div className="flex flex-col gap-2 text-sm text-white/80">
                  <a href="https://support.bloomz.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">support.bloomz.com</a>
                  <a href="https://bloomz.talentlms.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Bloomz Academy</a>
                  <span>PO Box 6, Redmond, WA 98074</span>
                </div>
              </div>
            </div>
          </RevealWrapper>
        </div>
      </section>
    </>
  );
}
