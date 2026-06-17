"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, SITE } from "@/lib/constants";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedItem, setExpandedItem] = useState(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  // Close menus on route change
  useEffect(() => {
    setActiveMenu(null);
    setMobileMenuOpen(false);
    setExpandedItem(null);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-55 transition-editorial duration-300 ${
        isScrolled || mobileMenuOpen
          ? "bg-ivory/95 backdrop-blur-md border-b border-hairline py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between relative z-50">
        {/* Logo */}
        <Link href="/" className="group flex flex-col focus:outline-none">
          <span className="font-serif text-2xl font-bold tracking-tight text-navy transition-colors">
            {SITE.name}
          </span>
          <span className="text-[9px] font-sans uppercase tracking-[0.2em] text-terracotta -mt-1 font-semibold">
            Foundation
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {NAV_ITEMS.map((item, idx) => {
            const hasChildren = item.children && item.children.length > 0;
            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => hasChildren && setActiveMenu(idx)}
                onMouseLeave={() => hasChildren && setActiveMenu(null)}
              >
                <Link
                  href={item.href}
                  className={`text-sm font-sans uppercase tracking-[0.08em] font-semibold text-ink/80 hover:text-navy focus:outline-none link-underline ${
                    pathname === item.href ? "text-navy" : ""
                  }`}
                >
                  {item.label}
                </Link>

                {/* Mega Menu Dropdown */}
                {hasChildren && activeMenu === idx && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[450px] transition-editorial">
                    <div className="bg-card border border-hairline p-6 shadow-xl rounded-sm">
                      <div className="mb-4 pb-3 border-b border-hairline">
                        <p className="text-xs uppercase tracking-wider text-terracotta font-semibold font-sans">
                          {item.label}
                        </p>
                        <p className="text-sm text-ink/70 mt-1 font-sans italic">
                          {item.description}
                        </p>
                      </div>
                      <div className="grid grid-cols-1 gap-3">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className="group flex items-center justify-between p-2 -mx-2 hover:bg-ivory transition-colors duration-200"
                          >
                            <span className="text-sm font-sans text-ink group-hover:text-navy font-medium">
                              {child.label}
                            </span>
                            <svg
                              className="w-4 h-4 text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M8.25 4.5l7.5 7.5-7.5 7.5"
                              />
                            </svg>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right CTA */}
        <div className="hidden lg:flex items-center space-x-4">
          <Link
            href="/get-involved"
            className="relative px-6 py-2.5 bg-navy text-ivory text-xs font-sans uppercase tracking-[0.1em] font-semibold transition-all duration-300 border border-navy hover:bg-transparent hover:text-navy hover:border-gold focus:outline-none"
          >
            Get Involved
          </Link>
        </div>

        {/* Mobile Menu Button - CSS Morphing Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden relative w-10 h-10 flex flex-col justify-center items-center text-navy hover:text-terracotta focus:outline-none z-50"
          aria-label="Toggle Navigation Menu"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span
              className={`h-[2px] w-full bg-current transition-all duration-300 origin-center ${
                mobileMenuOpen ? "rotate-45 translate-y-[8px]" : ""
              }`}
            />
            <span
              className={`h-[2px] w-full bg-current transition-all duration-300 ${
                mobileMenuOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`h-[2px] w-full bg-current transition-all duration-300 origin-center ${
                mobileMenuOpen ? "-rotate-45 -translate-y-[8px]" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Drawer Menu - Sliding Backdrop-blur Panel */}
      <div
        className={`lg:hidden fixed inset-0 h-screen w-screen z-40 bg-ivory/98 backdrop-blur-lg transition-all duration-500 ease-out flex flex-col justify-between pt-28 pb-10 px-6 overflow-y-auto ${
          mobileMenuOpen
            ? "opacity-100 translate-x-0"
            : "opacity-0 translate-x-full pointer-events-none"
        }`}
      >
        <nav className="flex flex-col space-y-5">
          {NAV_ITEMS.map((item, idx) => {
            const hasChildren = item.children && item.children.length > 0;
            return (
              <div key={item.label} className="border-b border-hairline pb-4">
                <div className="flex items-center justify-between">
                  <Link
                    href={item.href}
                    className={`text-lg font-serif font-bold transition-colors ${
                      pathname === item.href ? "text-gold" : "text-navy"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {hasChildren && (
                    <button
                      onClick={() => setExpandedItem(expandedItem === idx ? null : idx)}
                      className="p-2 text-gold focus:outline-none"
                      aria-label={`Toggle ${item.label} Submenu`}
                    >
                      <svg
                        className={`w-5 h-5 transition-transform duration-300 ${
                          expandedItem === idx ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                      </svg>
                    </button>
                  )}
                </div>
                <p className="text-xs text-ink/60 mt-1 font-sans pr-10">{item.description}</p>
                
                {hasChildren && (
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      expandedItem === idx
                        ? "grid-rows-[1fr] opacity-100 mt-3"
                        : "grid-rows-[0fr] opacity-0 pointer-events-none"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pl-4 border-l border-hairline flex flex-col space-y-3 pb-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            className={`text-sm font-sans py-0.5 transition-colors ${
                              pathname === child.href
                                ? "text-gold font-medium"
                                : "text-ink/80 hover:text-navy"
                            }`}
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Footer info at the bottom of the drawer */}
        <div className="space-y-6 pt-6 mt-6 border-t border-hairline">
          <Link
            href="/get-involved"
            className="block w-full text-center py-3 bg-navy text-ivory text-xs font-sans uppercase tracking-[0.1em] font-semibold border border-navy hover:bg-transparent hover:text-navy transition-all duration-300"
            onClick={() => setMobileMenuOpen(false)}
          >
            Get Involved
          </Link>

          <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[10px] font-sans uppercase tracking-widest text-terracotta font-bold">
                Contact Us
              </p>
              <a
                href={`mailto:${SITE.social.email}`}
                className="text-sm font-sans text-navy hover:text-gold transition-colors font-medium block"
              >
                {SITE.social.email}
              </a>
              <p className="text-xs font-sans text-ink/50 leading-relaxed font-light">
                Hebbal, Bengaluru, Karnataka
              </p>
            </div>

            <div className="flex items-center space-x-4">
              <a
                href={SITE.social.whatsapp}
                className="text-navy hover:text-gold transition-colors"
                aria-label="WhatsApp Channel"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.498 1.451 5.429 1.453 5.488 0 9.954-4.47 9.957-9.96.002-2.66-1.033-5.159-2.908-7.037C17.252 1.733 14.758.7 12.008.7c-5.49 0-9.957 4.47-9.96 9.96-.001 1.93.499 3.82 1.451 5.424L2.51 21.5l5.137-1.346zm12.333-6.697c-.303-.151-1.793-.884-2.072-.985-.278-.102-.482-.152-.684.152-.201.304-.78.985-.956 1.186-.176.201-.353.226-.656.075-.302-.15-1.278-.47-2.435-1.502-.9-.801-1.507-1.792-1.684-2.094-.177-.302-.019-.466.13-.616.136-.134.303-.353.454-.529.152-.176.202-.303.303-.505.101-.202.051-.378-.025-.53-.076-.151-.684-1.647-.937-2.253-.247-.599-.497-.518-.684-.528-.177-.01-.379-.01-.58-.01-.202 0-.531.075-.809.378-.278.303-1.062 1.037-1.062 2.529 0 1.492 1.085 2.932 1.237 3.133.152.202 2.137 3.262 5.178 4.571.723.311 1.288.497 1.728.637.726.23 1.386.198 1.908.12.582-.088 1.793-.733 2.046-1.442.253-.709.253-1.317.177-1.442-.075-.126-.278-.202-.581-.353z" />
                </svg>
              </a>
              <a
                href={SITE.social.linkedin}
                className="text-navy hover:text-gold transition-colors"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
