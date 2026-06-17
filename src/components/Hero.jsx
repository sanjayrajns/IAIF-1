import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[92vh] lg:min-h-screen flex items-center bg-navy overflow-hidden">
      {/* Background Image with Muted Navy Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.png"
          alt="Students and professionals collaborating in an open educational lab environment"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter saturate-[0.8] contrast-[1.05] brightness-[0.7]"
        />
        {/* Warm-neutral grade and navy overlay (12% opacity) */}
        <div className="absolute inset-0 bg-navy/20 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-navy/10" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full pt-24 md:pt-32 pb-16 md:pb-20">
        <div className="max-w-3xl space-y-8 animate-fade-up">
          {/* Tagline / Category Tag */}
          <span className="inline-block text-xs font-sans uppercase tracking-[0.2em] text-gold font-bold bg-white/5 border border-gold/20 px-3.5 py-1.5 backdrop-blur-sm">
            Fostering Nationalism & Skill Excellence
          </span>

          {/* Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-medium text-white tracking-tight leading-[1.05]">
            Bridging Industry <span className="italic font-normal font-serif text-gold">&amp;</span> Academia
          </h1>

          {/* Subheading */}
          <p className="font-sans text-base sm:text-lg md:text-xl text-ivory/80 leading-relaxed max-w-2xl font-light">
            {SITE.heroSubline}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
            <Link
              href="/get-involved"
              className="px-8 py-4 bg-navy text-ivory text-xs font-sans uppercase tracking-[0.15em] font-semibold text-center border border-navy hover:bg-transparent hover:text-white hover:border-gold transition-all duration-300"
            >
              Join the Movement
            </Link>
            <Link
              href="/impact"
              className="px-8 py-4 bg-transparent text-white text-xs font-sans uppercase tracking-[0.15em] font-semibold text-center border border-white/30 hover:border-gold transition-all duration-300"
            >
              See Our Impact
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Down Hint (Decorative) */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <svg
          className="w-6 h-6 text-ivory/40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </div>
    </section>
  );
}
