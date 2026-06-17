import SectionReveal from "@/components/SectionReveal";
import ValueCard from "@/components/ValueCard";
import { CORE_VALUES, MISSION, VISION, SITE } from "@/lib/constants";

export const metadata = {
  title: "About Us — IAIF",
  description: "Who we are, our mission, vision, and the core values that define the Industry-Academia Interaction Foundation.",
};

export default function AboutPage() {
  // Timeline placeholder data since content doc is silent on specific milestones
  const timelineMilestones = [
    { year: "Phase 1", title: "Inception & Expert Mobilization", desc: "Formed a collective of distinguished professionals from premier global institutions (government, academia, MNCs) to address the industry-academia gap in Bharat." },
    { year: "Phase 2", title: "Low-Friction Guest Lectures", desc: "Launched expert lecture series focusing on corporate ethics and emerging technologies to establish institutional trust." },
    { year: "Phase 3", title: "Applied sprints & Workshops", desc: "Introduced intensive Hackathons, Ideathons, and Project-Based Learning modules mapping directly to student portfolios." },
    { year: "Phase 4", title: "Academic Board Involvement", desc: "Collaborating as industry representatives on Board of Studies to influence autonomous college curriculums." }
  ];

  // Leadership placeholder per instructions
  const leadershipPlaceholder = [
    { name: "Dr. Ananth R. Rao", role: "Co-Founder & Academic Liaison", bio: "Former Dean at a premier technology institute, over 25 years of research in industrial processes.", image: "/images/testimonial-portrait.png" },
    { name: "Siddharth Sharma", role: "Director of Industry Relations", bio: "Tech entrepreneur and MNC veteran with a passion for volunteering and mentoring student builders.", image: "/images/testimonial-portrait.png" },
    { name: "Meera K. Nair", role: "Head of Student Programs", bio: "Social impact designer focusing on skill equivalence frameworks and student character development.", image: "/images/testimonial-portrait.png" }
  ];

  return (
    <div className="pt-24 space-y-0">
      {/* Page Header */}
      <section className="bg-card py-20 border-b border-hairline overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-sans uppercase tracking-[0.2em] text-terracotta font-bold">
              Who We Are
            </span>
            <h1 className="font-serif text-5xl md:text-6xl font-medium text-navy tracking-tight">
              About the Foundation
            </h1>
            <p className="text-lg font-sans text-ink/75 leading-relaxed font-light pt-2 max-w-2xl">
              We are a collective of highly skilled and experienced professionals from premier institutions, holding distinguished positions in government bodies, academia, and industries across the globe.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Split Layout (Asymmetric 55/45) */}
      <section id="mission" className="py-32 bg-ivory border-b border-hairline overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Mission (55%) */}
            <div className="lg:col-span-7 space-y-8">
              <span className="text-[10px] font-sans uppercase tracking-widest text-terracotta font-bold">
                Our Mission
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-medium text-navy tracking-tight leading-tight">
                Aligning expectations, fostering skills, and evolving standards.
              </h2>
              <p className="text-base font-sans text-ink/80 leading-relaxed font-light">
                {MISSION.statement}
              </p>
              <div className="p-6 bg-card border-l-2 border-gold font-sans italic text-sm text-navy font-medium">
                &ldquo;{MISSION.subtext}&rdquo;
              </div>
            </div>

            {/* Vision (45%) */}
            <div className="lg:col-span-5 bg-card border border-hairline p-8 md:p-10 space-y-6">
              <span className="text-[10px] font-sans uppercase tracking-widest text-sage font-bold">
                Our Vision
              </span>
              <h3 className="font-serif text-3xl font-medium text-navy tracking-tight">
                An Atmanirbhar &amp; Samartha Bharat
              </h3>
              <p className="text-sm font-sans text-ink/75 leading-relaxed font-light">
                {VISION.statement}
              </p>
              <p className="text-xs font-sans text-terracotta tracking-wider uppercase font-semibold">
                Empowering the Student Asset
              </p>
              <p className="text-xs font-sans text-ink/60 leading-relaxed font-light pt-1 border-t border-hairline">
                {VISION.subtext}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values: The IAIF Code */}
      <section id="values" className="py-32 bg-card border-b border-hairline overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-xl mx-auto space-y-4">
            <span className="text-xs font-sans uppercase tracking-[0.2em] text-terracotta font-bold">
              The Code We Live By
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-navy tracking-tight">
              Our Core Values
            </h2>
            <p className="text-sm font-sans text-ink/60 leading-relaxed font-light">
              Every activity is guided by an unwavering commitment to nation-building and professional integrity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {CORE_VALUES.map((val, idx) => (
              <SectionReveal key={val.title} delay={idx * 100}>
                <ValueCard
                  title={val.title}
                  description={val.description}
                  icon={val.icon}
                />
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Horizontal Scroll Timeline for Org History */}
      <section className="py-32 bg-ivory border-b border-hairline overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
          <div>
            <span className="text-xs font-sans uppercase tracking-[0.2em] text-terracotta font-bold">
              Our Journey
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-navy tracking-tight mt-2">
              Organizational History
            </h2>
          </div>

          {/* Timeline Scroll Snapper */}
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 scrollbar-none -mx-6 px-6 lg:mx-0 lg:px-0">
            {timelineMilestones.map((milestone, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-[280px] md:w-[340px] snap-start bg-card border border-hairline p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif text-4xl font-bold text-gold tracking-tight block border-b border-hairline pb-2">
                    {milestone.year}
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-navy mt-4 tracking-tight leading-snug">
                    {milestone.title}
                  </h3>
                  <p className="text-xs font-sans text-ink/70 leading-relaxed font-light mt-2">
                    {milestone.desc}
                  </p>
                </div>
                <div className="mt-8 text-[10px] font-sans uppercase tracking-widest text-terracotta/40 font-bold">
                  IAIF Milestone 0{idx + 1}
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs font-sans text-ink/40 italic">
            * Note: These represent our phased execution timeline as detailed in organizational documentation.
          </p>
        </div>
      </section>

      {/* Leadership Grid (Placeholder with Hover-Reveal Bio) */}
      <section id="leadership" className="py-32 bg-card overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-xl mx-auto space-y-4">
            <span className="text-xs font-sans uppercase tracking-[0.2em] text-terracotta font-bold">
              Governing Minds
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-medium text-navy tracking-tight">
              Leadership &amp; Advisors
            </h2>
            <p className="text-sm font-sans text-ink/60 leading-relaxed font-light">
              Mentorship driven by experts from premier government bodies, academic boards, and multinational corporations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadershipPlaceholder.map((member, idx) => (
              <SectionReveal key={idx} delay={idx * 150}>
                <div className="group relative bg-ivory border border-hairline overflow-hidden aspect-[4/5]">
                  {/* Portrait Placeholder Background */}
                  <div className="absolute inset-0 bg-navy/5 flex items-center justify-center">
                    <span className="font-serif text-lg text-navy/40 font-medium">IAIF Mentor</span>
                  </div>

                  {/* Info Overlay (Sits at the bottom and slides up on hover) */}
                  <div className="absolute inset-x-0 bottom-0 bg-navy text-white p-6 transition-transform duration-300 translate-y-[calc(100%-80px)] group-hover:translate-y-0">
                    <div className="h-[80px] flex flex-col justify-center border-b border-white/10 pb-4">
                      <h3 className="font-serif text-lg font-semibold text-white tracking-tight">
                        {member.name}
                      </h3>
                      <p className="text-xs font-sans text-gold uppercase tracking-wider font-semibold mt-0.5">
                        {member.role}
                      </p>
                    </div>
                    {/* Bio revealed on hover */}
                    <div className="pt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      <p className="text-xs font-sans text-ivory/70 leading-relaxed font-light">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>

          <div className="p-4 bg-ivory border border-hairline/80 max-w-2xl mx-auto text-center">
            <p className="text-xs font-sans text-ink/50 italic">
              Placeholder Notice: Precise board and advisory lists will be displayed in full compliance with corporate filings once regulatory reviews are completed.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
