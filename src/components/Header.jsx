"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, SITE } from "@/lib/constants";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedItem, setExpandedItem] = useState(null);
  const [menuClosing, setMenuClosing] = useState(false);
  const pathname = usePathname();
  const closeTimeout = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setActiveMenu(null);
    setMobileMenuOpen(false);
    setExpandedItem(null);
  }, [pathname]);

  const handleMenuEnter = (idx) => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setMenuClosing(false);
    setActiveMenu(idx);
  };

  const handleMenuLeave = () => {
    setMenuClosing(true);
    closeTimeout.current = setTimeout(() => {
      setActiveMenu(null);
      setMenuClosing(false);
    }, 200);
  };

  const isHome = pathname === "/";
  const showTransparent = !isScrolled && !mobileMenuOpen && isHome;

  return (
    <>
      <header
        style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 60 }}
        className={`transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled || mobileMenuOpen ? "py-3" : "py-4 md:py-5"
        }`}
      >
        {/* ─── Scrolled Glass Background ──────────────────── */}
        <div
          style={{ position: "absolute", inset: 0, zIndex: 0 }}
          className={`transition-opacity duration-500 ${
            isScrolled || mobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(247,243,236,0.92)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "1px",
              background: "linear-gradient(to right, transparent, #D8D3C7, transparent)",
            }}
          />
        </div>

        {/* ─── Nav Bar Content ────────────────────────────── */}
        <div
          style={{ position: "relative", zIndex: 10 }}
          className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8"
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>

            {/* ─── Logo ──────────────────────────────────── */}
            <Link
              href="/"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                textDecoration: "none",
                flexShrink: 0,
              }}
            >
              <div style={{ position: "relative" }}>
                <span
                  className="font-serif"
                  style={{
                    fontSize: "26px",
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    lineHeight: 1,
                    color: showTransparent ? "#ffffff" : "#14213D",
                    transition: "color 0.3s",
                  }}
                >
                  {SITE.name}
                </span>
                {/* Gold dot */}
                <span
                  style={{
                    position: "absolute",
                    bottom: "0px",
                    right: "-8px",
                    width: "6px",
                    height: "6px",
                    backgroundColor: "#C49A45",
                    borderRadius: "50%",
                    opacity: 0.8,
                  }}
                />
              </div>

              {/* Separator + Foundation */}
              <div
                style={{
                  width: "1px",
                  height: "28px",
                  backgroundColor: showTransparent ? "rgba(255,255,255,0.2)" : "#D8D3C7",
                  transition: "background-color 0.3s",
                }}
                className="hidden sm:block"
              />
              <span
                className="hidden sm:block font-sans"
                style={{
                  fontSize: "10px",
                  textTransform: "uppercase",
                  letterSpacing: "0.18em",
                  fontWeight: 600,
                  color: showTransparent ? "rgba(196,154,69,0.9)" : "#A85D3B",
                  transition: "color 0.3s",
                }}
              >
                Foundation
              </span>
            </Link>

            {/* ─── Desktop Navigation ────────────────────── */}
            <nav
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
              className="hidden lg:flex"
            >
              {NAV_ITEMS.map((item, idx) => {
                const hasChildren = item.children && item.children.length > 0;
                const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));

                return (
                  <div
                    key={item.label}
                    style={{ position: "relative" }}
                    onMouseEnter={() => hasChildren && handleMenuEnter(idx)}
                    onMouseLeave={() => hasChildren && handleMenuLeave()}
                  >
                    <Link
                      href={item.href}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        padding: "8px 14px",
                        fontSize: "12px",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        fontWeight: 600,
                        textDecoration: "none",
                        transition: "color 0.3s",
                        position: "relative",
                        whiteSpace: "nowrap",
                        color: isActive
                          ? showTransparent ? "#C49A45" : "#14213D"
                          : showTransparent ? "rgba(255,255,255,0.75)" : "rgba(32,35,31,0.55)",
                      }}
                      className="font-sans group"
                      onMouseEnter={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.color = showTransparent ? "#ffffff" : "#14213D";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.color = showTransparent
                            ? "rgba(255,255,255,0.75)"
                            : "rgba(32,35,31,0.55)";
                        }
                      }}
                    >
                      {item.label}
                      {hasChildren && (
                        <svg
                          style={{
                            width: "10px",
                            height: "10px",
                            transition: "transform 0.3s",
                            transform: activeMenu === idx ? "rotate(180deg)" : "rotate(0deg)",
                          }}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                        </svg>
                      )}
                      {/* Active gold underline */}
                      <span
                        style={{
                          position: "absolute",
                          bottom: "2px",
                          left: "14px",
                          right: "14px",
                          height: "2px",
                          borderRadius: "1px",
                          backgroundColor: "#C49A45",
                          transform: isActive ? "scaleX(1)" : "scaleX(0)",
                          transition: "transform 0.3s cubic-bezier(0.16,1,0.3,1)",
                          transformOrigin: "center",
                        }}
                      />
                    </Link>

                    {/* ─── Dropdown ─────────────────────────── */}
                    {hasChildren && activeMenu === idx && (
                      <div
                        className={menuClosing ? "animate-dropdown-out" : "animate-dropdown-in"}
                        style={{
                          position: "absolute",
                          left: "50%",
                          top: "100%",
                          paddingTop: "12px",
                          width: "340px",
                        }}
                      >
                        {/* Caret */}
                        <div
                          style={{
                            position: "absolute",
                            top: "6px",
                            left: "50%",
                            transform: "translateX(-50%) rotate(45deg)",
                            width: "10px",
                            height: "10px",
                            backgroundColor: "#fff",
                            borderTop: "1px solid #D8D3C780",
                            borderLeft: "1px solid #D8D3C780",
                            zIndex: 1,
                          }}
                        />
                        <div
                          style={{
                            position: "relative",
                            backgroundColor: "#ffffff",
                            border: "1px solid rgba(216,211,199,0.7)",
                            borderRadius: "10px",
                            boxShadow: "0 20px 60px rgba(20,33,61,0.12), 0 4px 12px rgba(20,33,61,0.06)",
                            overflow: "hidden",
                          }}
                        >
                          {/* Header */}
                          <div style={{
                            padding: "16px 20px 14px",
                            borderBottom: "1px solid rgba(216,211,199,0.5)",
                            background: "linear-gradient(to right, #FBF9F5, #ffffff)",
                          }}>
                            <p className="font-sans" style={{
                              fontSize: "10px",
                              textTransform: "uppercase",
                              letterSpacing: "0.2em",
                              fontWeight: 700,
                              color: "#A85D3B",
                            }}>
                              {item.label}
                            </p>
                            <p className="font-sans" style={{
                              fontSize: "12px",
                              color: "rgba(32,35,31,0.5)",
                              marginTop: "4px",
                              fontWeight: 300,
                              lineHeight: 1.5,
                            }}>
                              {item.description}
                            </p>
                          </div>
                          {/* Links */}
                          <div style={{ padding: "8px" }}>
                            {item.children.map((child) => (
                              <Link
                                key={child.label}
                                href={child.href}
                                className="group/link"
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: "10px",
                                  padding: "10px 12px",
                                  borderRadius: "6px",
                                  textDecoration: "none",
                                  transition: "background-color 0.2s",
                                }}
                                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "rgba(247,243,236,0.8)"; }}
                                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; }}
                              >
                                <span style={{
                                  width: "3px",
                                  height: "16px",
                                  borderRadius: "2px",
                                  backgroundColor: "transparent",
                                  transition: "background-color 0.2s",
                                  flexShrink: 0,
                                }}
                                  className="group-hover/link:!bg-gold"
                                />
                                <span className="font-sans" style={{
                                  fontSize: "13px",
                                  color: "rgba(32,35,31,0.75)",
                                  fontWeight: 500,
                                  letterSpacing: "0.02em",
                                  flexGrow: 1,
                                  transition: "color 0.2s",
                                }}
                                  className="font-sans group-hover/link:!text-navy"
                                >
                                  {child.label}
                                </span>
                                <svg
                                  style={{
                                    width: "14px",
                                    height: "14px",
                                    color: "transparent",
                                    transition: "color 0.2s, transform 0.2s",
                                    flexShrink: 0,
                                  }}
                                  className="group-hover/link:!text-gold group-hover/link:translate-x-0.5"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  viewBox="0 0 24 24"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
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

            {/* ─── Right: CTA + Mobile Toggle ────────────── */}
            <div style={{ display: "flex", alignItems: "center", gap: "12px", flexShrink: 0 }}>
              {/* Desktop CTA */}
              <Link
                href="/get-involved"
                className="hidden lg:inline-flex font-sans"
                style={{
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 22px",
                  fontSize: "11px",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  fontWeight: 700,
                  textDecoration: "none",
                  borderRadius: "3px",
                  transition: "all 0.3s",
                  backgroundColor: showTransparent ? "rgba(255,255,255,0.1)" : "#14213D",
                  color: showTransparent ? "#ffffff" : "#FBF9F5",
                  border: showTransparent ? "1px solid rgba(255,255,255,0.2)" : "1px solid #14213D",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#C49A45";
                  e.currentTarget.style.color = "#14213D";
                  e.currentTarget.style.borderColor = "#C49A45";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = showTransparent ? "rgba(255,255,255,0.1)" : "#14213D";
                  e.currentTarget.style.color = showTransparent ? "#ffffff" : "#FBF9F5";
                  e.currentTarget.style.borderColor = showTransparent ? "rgba(255,255,255,0.2)" : "#14213D";
                }}
              >
                Get Involved
                <svg style={{ width: "14px", height: "14px" }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>

              {/* ─── Mobile Hamburger ────────────────────── */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  width: "44px",
                  height: "44px",
                  borderRadius: "6px",
                  border: "none",
                  backgroundColor: "transparent",
                  cursor: "pointer",
                  position: "relative",
                  zIndex: 60,
                  color: mobileMenuOpen
                    ? "#14213D"
                    : showTransparent ? "#ffffff" : "#14213D",
                  transition: "color 0.3s",
                }}
                aria-label="Toggle Navigation Menu"
              >
                <div style={{ width: "20px", display: "flex", flexDirection: "column", gap: "5px" }}>
                  <span
                    style={{
                      display: "block",
                      height: "1.5px",
                      width: "100%",
                      backgroundColor: "currentColor",
                      transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
                      transformOrigin: "center",
                      transform: mobileMenuOpen ? "rotate(45deg) translateY(6.5px)" : "none",
                    }}
                  />
                  <span
                    style={{
                      display: "block",
                      height: "1.5px",
                      width: mobileMenuOpen ? "0px" : "14px",
                      backgroundColor: "currentColor",
                      transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
                      opacity: mobileMenuOpen ? 0 : 1,
                    }}
                  />
                  <span
                    style={{
                      display: "block",
                      height: "1.5px",
                      width: "100%",
                      backgroundColor: "currentColor",
                      transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
                      transformOrigin: "center",
                      transform: mobileMenuOpen ? "rotate(-45deg) translateY(-6.5px)" : "none",
                    }}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ─── Mobile Drawer (OUTSIDE header, full viewport) ── */}
      {mobileMenuOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 55,
            display: "flex",
            flexDirection: "column",
          }}
          className="lg:hidden"
        >
          {/* Backdrop */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(247,243,236,0.97)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
            }}
          />

          {/* Scrollable content */}
          <div
            style={{
              position: "relative",
              zIndex: 10,
              paddingTop: "88px",
              paddingBottom: "40px",
              paddingLeft: "24px",
              paddingRight: "24px",
              overflowY: "auto",
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Nav Items */}
            <nav style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              {NAV_ITEMS.map((item, idx) => {
                const hasChildren = item.children && item.children.length > 0;
                const isActive = pathname === item.href;

                return (
                  <div key={item.label}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "14px 0",
                        borderBottom: "1px solid rgba(216,211,199,0.4)",
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        style={{
                          textDecoration: "none",
                          flexGrow: 1,
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <span
                            className="font-sans"
                            style={{
                              fontSize: "10px",
                              fontWeight: 700,
                              color: "rgba(196,154,69,0.5)",
                              fontVariantNumeric: "tabular-nums",
                            }}
                          >
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span
                            className="font-serif"
                            style={{
                              fontSize: "20px",
                              fontWeight: 500,
                              letterSpacing: "-0.02em",
                              color: isActive ? "#C49A45" : "#14213D",
                            }}
                          >
                            {item.label}
                          </span>
                        </div>
                        <p
                          className="font-sans"
                          style={{
                            fontSize: "11px",
                            color: "rgba(32,35,31,0.4)",
                            marginTop: "2px",
                            paddingLeft: "32px",
                            fontWeight: 300,
                          }}
                        >
                          {item.description}
                        </p>
                      </Link>

                      {hasChildren && (
                        <button
                          onClick={() => setExpandedItem(expandedItem === idx ? null : idx)}
                          style={{
                            padding: "8px",
                            color: "rgba(196,154,69,0.5)",
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            flexShrink: 0,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                          aria-label={`Toggle ${item.label} Submenu`}
                        >
                          <svg
                            style={{
                              width: "16px",
                              height: "16px",
                              transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)",
                              transform: expandedItem === idx ? "rotate(180deg)" : "rotate(0deg)",
                            }}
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

                    {/* Sub-links collapse */}
                    {hasChildren && expandedItem === idx && (
                      <div style={{ paddingLeft: "32px", paddingTop: "4px", paddingBottom: "8px" }}>
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="font-sans"
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "10px",
                              padding: "8px 0",
                              fontSize: "14px",
                              textDecoration: "none",
                              color: pathname === child.href ? "#C49A45" : "rgba(32,35,31,0.55)",
                              fontWeight: pathname === child.href ? 500 : 400,
                            }}
                          >
                            <span style={{
                              width: "4px",
                              height: "4px",
                              borderRadius: "50%",
                              backgroundColor: "rgba(196,154,69,0.35)",
                              flexShrink: 0,
                            }} />
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Footer of drawer */}
            <div style={{ paddingTop: "24px", marginTop: "16px", borderTop: "1px solid rgba(216,211,199,0.4)" }}>
              <Link
                href="/get-involved"
                onClick={() => setMobileMenuOpen(false)}
                className="font-sans"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  width: "100%",
                  padding: "14px 0",
                  backgroundColor: "#14213D",
                  color: "#FBF9F5",
                  fontSize: "11px",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  fontWeight: 700,
                  textDecoration: "none",
                  borderRadius: "3px",
                  border: "1px solid #14213D",
                }}
              >
                Get Involved
                <svg style={{ width: "14px", height: "14px" }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "16px" }}>
                <div>
                  <a
                    href={`mailto:${SITE.social.email}`}
                    className="font-sans"
                    style={{ fontSize: "14px", color: "#14213D", fontWeight: 500, textDecoration: "none" }}
                  >
                    {SITE.social.email}
                  </a>
                  <p className="font-sans" style={{ fontSize: "11px", color: "rgba(32,35,31,0.35)", fontWeight: 300, marginTop: "2px" }}>
                    Hebbal, Bengaluru
                  </p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <a href={SITE.social.linkedin} style={{ color: "rgba(32,35,31,0.25)", textDecoration: "none" }} aria-label="LinkedIn">
                    <svg style={{ width: "18px", height: "18px" }} fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                  </a>
                  <a href={SITE.social.whatsapp} style={{ color: "rgba(32,35,31,0.25)", textDecoration: "none" }} aria-label="WhatsApp">
                    <svg style={{ width: "18px", height: "18px" }} fill="currentColor" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
