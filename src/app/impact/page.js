"use client";

import { useState } from "react";
import StatCounter from "@/components/StatCounter";
import ChallengeTable from "@/components/ChallengeTable";
import SectionReveal from "@/components/SectionReveal";
import { IMPACT_STATS, EXECUTION_STRATEGY } from "@/lib/constants";

export default function ImpactPage() {
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    {
      q: "How are IAIF funds utilized?",
      a: "Funds are mobilized exclusively for organizing student sprints (hackathons, ideathons), supporting applied research/R&D projects for undergraduates, and preparing open faculty development contents. We maintain strict audited compliance under public trust guidelines."
    },
    {
      q: "Who qualifies to join as a Volunteer Expert?",
      a: "Professionals currently holding distinguished positions in government bodies, academia, or global industries (including MNCs) who are passionate about national growth and volunteering their expertise without self-interest strings attached."
    },
    {
      q: "How do IAIF micro-credentials carry academic weight?",
      a: "We partner with autonomous colleges and universities to integrate 4-week industry-led micro-modules into the elective or assessment structures of current courses, ensuring students receive credit-equivalence for applied projects."
    },
    {
      q: "Is IAIF affiliated with any political organization?",
      a: "No. IAIF is an independent, non-profit public trust focused strictly on technical excellence, professional integrity, and building a capable (Samartha) and self-sufficient (Atmanirbhar) Bharat."
    }
  ];

  return (
    <div className="pt-24 space-y-0">
      {/* Page Header */}
      <section className="bg-card py-16 md:py-20 border-b border-hairline overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-sans uppercase tracking-[0.2em] text-terracotta font-bold">
              Evidence &amp; Agility
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-medium text-navy tracking-tight">
              Impact &amp; Transparency
            </h1>
            <p className="text-lg font-sans text-ink/75 leading-relaxed font-light pt-2 max-w-2xl">
              We track our success not by hours volunteered, but by the structural agility of the academic institutions we support, the character of the student leaders we build, and our adherence to national growth.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Dashboard */}
      <section className="py-16 md:py-24 bg-ivory border-b border-hairline overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
          <h2 className="font-serif text-3xl font-medium text-navy tracking-tight text-center">
            Key Indicators
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {IMPACT_STATS.map((stat, idx) => (
              <SectionReveal key={idx} delay={idx * 100}>
                <div className="bg-card border border-hairline p-8 rounded-sm">
                  <StatCounter
                    targetValue={stat.value}
                    suffix={stat.suffix}
                    label={stat.label}
                  />
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Before / After Module */}
      <section className="py-16 md:py-32 bg-card border-b border-hairline overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-xl mx-auto space-y-4">
            <span className="text-xs font-sans uppercase tracking-[0.2em] text-terracotta font-bold">
              Systemic Shift
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-navy tracking-tight">
              The Paradigm Shift
            </h2>
            <p className="text-sm font-sans text-ink/60 leading-relaxed font-light">
              Bridging the gap to move student mindsets from rote academic compliance to high-value industrial execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Before (Traditional) */}
            <div className="bg-ivory border border-hairline p-8 space-y-6">
              <span className="text-[10px] font-sans uppercase tracking-widest text-ink/50 font-bold">
                Conventional Framework
              </span>
              <h3 className="font-serif text-2xl font-medium text-ink/80 tracking-tight">
                Academic Inertia
              </h3>
              <ul className="space-y-4 text-sm font-sans text-ink/70 font-light">
                <li className="flex items-start gap-2.5">
                  <span className="text-terracotta font-bold">✕</span>
                  <span>Rote memorization focused entirely on passing written exams.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-terracotta font-bold">✕</span>
                  <span>Course syllabus decoupled from rapidly shifting industry stacks.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-terracotta font-bold">✕</span>
                  <span>Limited mentoring access, skewing benefits to Tier 1 cities only.</span>
                </li>
              </ul>
            </div>

            {/* After (IAIF Model) */}
            <div className="bg-navy text-white p-8 space-y-6">
              <span className="text-[10px] font-sans uppercase tracking-widest text-gold font-bold">
                The IAIF Loop
              </span>
              <h3 className="font-serif text-2xl font-medium text-white tracking-tight">
                Samartha Bharat Skills
              </h3>
              <ul className="space-y-4 text-sm font-sans text-ivory/80 font-light">
                <li className="flex items-start gap-2.5">
                  <span className="text-gold font-bold">✓</span>
                  <span>Credit-equivalence projects focusing on hands-on prototype builds.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-gold font-bold">✓</span>
                  <span>Board of Studies reps aligning curriculums to global MNC standards.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-gold font-bold">✓</span>
                  <span>Train-the-Trainer loops scaling skills to Tier 2 &amp; 3 institutions.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Geographic Reach (Muted styled visualizer) */}
      <section className="py-16 md:py-32 bg-ivory border-b border-hairline overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Column Description */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-sans uppercase tracking-[0.2em] text-terracotta font-bold">
                Geographic Presence
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-medium text-navy tracking-tight leading-tight">
                Spreading the Synergy
              </h2>
              <p className="text-sm font-sans text-ink/75 leading-relaxed font-light">
                From our headquarters in Bengaluru, Karnataka, we coordinate digital mentoring and physical workshops targeting institutions across states.
              </p>
              <div className="space-y-3 pt-2">
                <div className="flex justify-between text-xs font-sans border-b border-hairline pb-2">
                  <span className="text-navy font-semibold">Headquarters</span>
                  <span className="text-ink/60">Bengaluru, Karnataka</span>
                </div>
                <div className="flex justify-between text-xs font-sans border-b border-hairline pb-2">
                  <span className="text-navy font-semibold">Expert Coverage</span>
                  <span className="text-ink/60">Pan-India &amp; Global Experts</span>
                </div>
                <div className="flex justify-between text-xs font-sans border-b border-hairline pb-2">
                  <span className="text-navy font-semibold">Primary Target</span>
                  <span className="text-ink/60">Tier 2 / Tier 3 Campus Hubs</span>
                </div>
              </div>
            </div>

            {/* Right Column Custom desaturated visual map */}
            <div className="lg:col-span-7 bg-card border border-hairline aspect-video w-full flex items-center justify-center p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-navy/[0.02]" />
              {/* Minimalist Grid representation representing state hubs */}
              <div className="relative text-center space-y-3 z-10">
                <span className="text-[10px] font-sans uppercase tracking-widest text-gold font-bold">
                  Network Node Map
                </span>
                <p className="text-xs font-sans text-ink/40 max-w-sm mx-auto leading-relaxed">
                  A custom desaturated GIS representation of our active university chapters and digital hubs will load here under compliance.
                </p>
                <div className="flex justify-center gap-1.5 pt-4">
                  <span className="w-2.5 h-2.5 bg-navy rounded-full animate-ping" />
                  <span className="w-2.5 h-2.5 bg-navy rounded-full" />
                  <span className="w-2.5 h-2.5 bg-terracotta rounded-full" />
                  <span className="w-2.5 h-2.5 bg-sage rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges & Best Practices Table */}
      <section id="challenges" className="py-16 md:py-32 bg-card border-b border-hairline overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-xl mx-auto space-y-4">
            <span className="text-xs font-sans uppercase tracking-[0.2em] text-terracotta font-bold">
              Overcoming Inertia
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-navy tracking-tight">
              Challenges &amp; Best Practices
            </h2>
            <p className="text-sm font-sans text-ink/60 leading-relaxed font-light">
              How we tackle academic rigidness, resource limitations, and faculty resistance with proven agile solutions.
            </p>
          </div>

          <ChallengeTable />
        </div>
      </section>

      {/* Core Execution Strategy */}
      <section id="strategy" className="py-16 md:py-32 bg-ivory border-b border-hairline overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-xl mx-auto space-y-4">
            <span className="text-xs font-sans uppercase tracking-[0.2em] text-terracotta font-bold">
              Our Methodology
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-navy tracking-tight">
              Execution Strategy
            </h2>
            <p className="text-sm font-sans text-ink/60 leading-relaxed font-light">
              Four tactical pillars ensuring sustainable development, policy alignment, and national contribution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {EXECUTION_STRATEGY.map((strat, idx) => (
              <SectionReveal key={idx} delay={idx * 100}>
                <div className="bg-card border border-hairline p-8 h-full space-y-4 hover:border-gold/30 transition-editorial duration-300">
                  <span className="font-serif text-gold text-lg font-bold block">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-xl font-medium text-navy tracking-tight">
                    {strat.title}
                  </h3>
                  <p className="text-xs font-sans text-ink/75 leading-relaxed font-light">
                    {strat.description}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Transparency & Annual Downloads */}
      <section id="transparency" className="py-16 md:py-32 bg-card border-b border-hairline overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-xl mx-auto space-y-4">
            <span className="text-xs font-sans uppercase tracking-[0.2em] text-terracotta font-bold">
              Audited Governance
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-navy tracking-tight">
              Governance &amp; Reports
            </h2>
            <p className="text-sm font-sans text-ink/60 leading-relaxed font-light">
              Committed to maximum organizational transparency, professional integrity, and compliance audits.
            </p>
          </div>

          {/* Download cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { title: "Annual Compliance Audit", format: "PDF Statement", status: "Available" },
              { title: "80G Tax-Exemption Filing", format: "Registration Copy", status: "Available" },
              { title: "Financial Donor Registry", format: "Donation Ledger", status: "Placeholder" }
            ].map((report, idx) => (
              <div
                key={idx}
                className="bg-ivory border border-hairline p-8 flex flex-col justify-between hover:border-gold/30 transition-editorial duration-300"
              >
                <div>
                  <span className="text-[9px] font-sans uppercase tracking-widest text-terracotta font-bold">
                    {report.format}
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-navy mt-2 leading-snug">
                    {report.title}
                  </h3>
                </div>

                <div className="mt-8 pt-4 border-t border-hairline flex items-center justify-between">
                  <span className="text-xs font-sans text-ink/60">{report.status}</span>
                  {report.status === "Available" ? (
                    <button
                      onClick={() => alert(`Downloading ${report.title} copy shortly.`)}
                      className="text-xs font-sans uppercase tracking-wider text-navy font-semibold hover:text-gold transition-colors"
                    >
                      Download &darr;
                    </button>
                  ) : (
                    <span className="text-xs font-sans uppercase tracking-wider text-ink/30 italic">
                      Pending
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Borderless Accordion */}
      <section className="py-16 md:py-32 bg-ivory overflow-hidden">
        <div className="max-w-3xl mx-auto px-6 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-xs font-sans uppercase tracking-[0.2em] text-terracotta font-bold">
              Frequently Asked Questions
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-navy tracking-tight">
              Governance Q&amp;A
            </h2>
          </div>

          <div className="divide-y divide-hairline">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div key={index} className="py-6 first:pt-0 last:pb-0">
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full flex justify-between items-center text-left py-2 focus:outline-none"
                  >
                    <span className="font-serif text-xl font-medium text-navy tracking-tight hover:text-gold transition-colors">
                      {faq.q}
                    </span>
                    <span className="text-gold text-2xl font-light">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="text-sm font-sans text-ink/75 leading-relaxed font-light mt-3 pl-2 border-l border-gold/30 animate-fade-in">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
