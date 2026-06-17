"use client";

import { useRef, useState, useEffect } from "react";

export default function TimelineScroll({ milestones }) {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollLeft = container.scrollLeft;
          const maxScrollLeft = container.scrollWidth - container.clientWidth;
          if (maxScrollLeft > 0) {
            const percentage = scrollLeft / maxScrollLeft;
            const index = Math.round(percentage * (milestones.length - 1));
            setActiveIndex(index);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    return () => container.removeEventListener("scroll", handleScroll);
  }, [milestones.length]);

  return (
    <div className="space-y-6">
      {/* Timeline Scroll Snapper */}
      <div
        ref={containerRef}
        className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 scrollbar-none -mx-6 px-6 lg:mx-0 lg:px-0"
        style={{ scrollBehavior: "smooth" }}
      >
        {milestones.map((milestone, idx) => (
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

      {/* Mobile Scroll Indicator Dots */}
      <div className="flex justify-center items-center space-x-2 lg:hidden">
        {milestones.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              if (containerRef.current) {
                const container = containerRef.current;
                const maxScrollLeft = container.scrollWidth - container.clientWidth;
                const scrollTarget = (idx / (milestones.length - 1)) * maxScrollLeft;
                container.scrollTo({
                  left: scrollTarget,
                  behavior: "smooth",
                });
              }
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeIndex === idx ? "w-6 bg-gold" : "w-2 bg-hairline hover:bg-gold/40"
            }`}
            aria-label={`Go to phase ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
