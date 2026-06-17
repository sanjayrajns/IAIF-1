"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, SITE } from "@/lib/constants";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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

  // Close menus on route change
  useEffect(() => {
    setActiveMenu(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-editorial duration-300 ${
        isScrolled
          ? "bg-ivory/95 backdrop-blur-md border-b border-hairline py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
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

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-navy hover:text-terracotta focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[60px] bg-ivory z-40 border-t border-hairline overflow-y-auto px-6 py-8 animate-fade-in">
          <nav className="flex flex-col space-y-6">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="border-b border-hairline pb-4">
                <Link
                  href={item.href}
                  className="text-lg font-serif text-navy font-bold flex items-center justify-between"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
                <p className="text-xs text-ink/60 mt-1 font-sans mb-3">{item.description}</p>
                {item.children && item.children.length > 0 && (
                  <div className="pl-4 border-l border-hairline flex flex-col space-y-2 mt-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="text-sm font-sans text-ink/80 hover:text-navy py-1"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/get-involved"
              className="w-full text-center py-3 bg-navy text-ivory text-xs font-sans uppercase tracking-[0.1em] font-semibold border border-navy hover:bg-transparent hover:text-navy transition-all duration-300"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Involved
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
