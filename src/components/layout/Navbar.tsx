"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon, Stethoscope } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/articles", label: "Articles" },
  { href: "/guidelines", label: "Guidelines" },
  { href: "/diagnostics", label: "Diagnostics" },
  { href: "/presentations", label: "Presentations" },
  { href: "/tools", label: "Tools" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const navBg = scrolled || !isHome
    ? "bg-[var(--nav-scroll)] shadow-md shadow-black/5 backdrop-blur-md border-b border-[var(--card-border)]"
    : "bg-transparent";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          navBg,
          scrolled ? "py-3" : "py-5"
        )}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group"
            aria-label="Home"
          >
            <div className="w-9 h-9 rounded-lg bg-teal flex items-center justify-center shadow-md group-hover:shadow-teal/30 transition-shadow">
              <Stethoscope className="w-5 h-5 text-white" aria-hidden />
            </div>
            <div className="leading-none">
              <span
                className={cn(
                  "block font-heading font-bold text-base transition-colors",
                  scrolled || !isHome ? "text-[var(--fg)]" : "text-white"
                )}
              >
                {siteConfig.doctor.name.replace("Dr. ", "Dr.\u00A0")}
              </span>
              <span
                className={cn(
                  "block text-[11px] font-medium transition-colors",
                  scrolled || !isHome ? "text-[var(--muted-fg)]" : "text-white/70"
                )}
              >
                {siteConfig.doctor.specialization}
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors",
                    active
                      ? "text-teal bg-teal/10"
                      : scrolled || !isHome
                        ? "text-[var(--fg)] hover:text-teal hover:bg-teal/10"
                        : "text-white/85 hover:text-white hover:bg-white/10"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <button
              onClick={toggle}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className={cn(
                "w-9 h-9 rounded-lg flex items-center justify-center transition-colors",
                scrolled || !isHome
                  ? "text-[var(--muted-fg)] hover:text-teal hover:bg-teal/10"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              )}
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>

            {/* CTA */}
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold bg-teal text-white hover:bg-teal-dark transition-colors shadow-sm"
            >
              Contact
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className={cn(
                "lg:hidden w-9 h-9 rounded-lg flex items-center justify-center transition-colors",
                scrolled || !isHome
                  ? "text-[var(--fg)] hover:bg-teal/10"
                  : "text-white hover:bg-white/10"
              )}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div
            className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            aria-hidden
          />
          <nav
            id="mobile-menu"
            className="absolute top-0 right-0 h-full w-72 bg-[var(--card-bg)] border-l border-[var(--card-border)] pt-20 px-6 pb-8 flex flex-col gap-1 overflow-y-auto shadow-2xl"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-4 py-3 rounded-xl text-base font-medium transition-colors",
                    active
                      ? "bg-teal/10 text-teal"
                      : "text-[var(--fg)] hover:bg-teal/10 hover:text-teal"
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-4 pt-4 border-t border-[var(--card-border)]">
              <Link
                href="/contact"
                className="w-full flex items-center justify-center px-4 py-3 rounded-xl text-sm font-semibold bg-teal text-white hover:bg-teal-dark transition-colors"
              >
                Book Appointment
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
