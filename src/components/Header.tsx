"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Clock, Mail, Phone, X } from "lucide-react";
import { StrongXLogo } from "./Icons";

const SERVICE_LINKS = [
  { label: "Gym", href: "#our-services" },
  { label: "Yoga", href: "#our-services" },
  { label: "Kickfit", href: "#our-services" },
  { label: "Group-X", href: "#our-services" },
  { label: "Swimming", href: "#our-services" },
];

function ServicesDropdown({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <div
      className="relative"
      onMouseEnter={() => onOpenChange(true)}
      onMouseLeave={() => onOpenChange(false)}
    >
      <button
        type="button"
        onClick={() => onOpenChange(!open)}
        className="flex items-center gap-1.5 text-[#bdbdbd] hover:text-white transition-colors duration-300 py-1 cursor-pointer"
        aria-expanded={open}
      >
        <span>Services</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-150 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.15, ease: [0.44, 0, 0.56, 1] }}
            className="absolute left-0 top-full pt-2 z-50"
          >
            <div className="min-w-[148px] bg-[#121212] border border-[#222222] rounded-[8px] p-1.5 shadow-2xl">
              {SERVICE_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => onOpenChange(false)}
                  className="block w-full px-3 py-1 rounded-[4px] text-[16px] font-normal leading-[180%] text-[#efefef] hover:text-[#efefef] hover:bg-white/5 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [stickyServicesOpen, setStickyServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinkClass =
    "text-[#bdbdbd] hover:text-white transition-colors duration-300";

  return (
    <>
      {/* Initial Desktop Two-Tier Diagonal Header (110px) */}
      <header className="hidden xl:block relative z-40 w-full h-[110px] bg-black">
        <div className="w-full h-full px-6 flex items-center gap-[101px]">
          {/* Left Logo Zone */}
          <div className="shrink-0 flex items-center">
            <Link href="/" className="relative z-10 inline-flex items-center">
              <StrongXLogo />
            </Link>
          </div>

          {/* Right Two-Tier Stack */}
          <div className="relative flex-1 h-full flex flex-col justify-between">
            {/* Diagonal 1px separator slanting down-right */}
            <svg
              className="absolute top-0 left-0 w-[55px] h-[110px] pointer-events-none"
              viewBox="0 0 55 110"
              fill="none"
              aria-hidden="true"
            >
              <line
                x1="0.5"
                y1="0"
                x2="54.5"
                y2="110"
                stroke="#1a1a1a"
                strokeWidth="1"
              />
            </svg>

            {/* Top Contact Tier (49px) */}
            <div className="h-[49px] flex items-center justify-between pl-[72px] font-body text-[14px] leading-[180%]">
              <div className="flex items-center gap-2 text-[#efefef]">
                <Clock className="w-[18px] h-[18px] text-[#efd915] stroke-[1.6]" />
                <span>6 a.m - 9 p.m (Mon - Sun)</span>
              </div>
              <div className="flex items-center gap-9 text-[#dcdcdc]">
                <a
                  href="tel:+2590256215"
                  className="flex items-center gap-1.5 hover:text-white transition-colors duration-300"
                >
                  <Phone className="w-[16px] h-[16px] text-[#efd915] stroke-[1.6]" />
                  <span>+259 (0) 256 215</span>
                </a>
                <a
                  href="mailto:contact@strongx.com"
                  className="flex items-center gap-2 hover:text-white transition-colors duration-300"
                >
                  <Mail className="w-[16px] h-[16px] text-[#efd915] stroke-[1.6]" />
                  <span>contact@strongx.com</span>
                </a>
              </div>
            </div>

            {/* 1px Divider (#1a1a1a) */}
            <div className="ml-[25px] w-[calc(100%-25px)] h-[1px] bg-[#1a1a1a]" />

            {/* Bottom Nav Tier (60px) */}
            <nav
              aria-label="Primary"
              className="h-[60px] py-3 pl-[72px] pr-0 flex items-center justify-between"
            >
              <div className="flex items-center gap-11 text-[16px] font-bold leading-[180%] font-body">
                <Link href="#hero-section" className={navLinkClass}>
                  Home
                </Link>
                <Link href="#feature-1" className={navLinkClass}>
                  About us
                </Link>

                <ServicesDropdown
                  open={servicesOpen}
                  onOpenChange={setServicesOpen}
                />

                <Link href="#blog" className={navLinkClass}>
                  Blog
                </Link>
                <Link href="#all-branchs" className={navLinkClass}>
                  Contact us
                </Link>
              </div>

              <Link
                href="#sign-up"
                className="w-[128px] h-[36px] pl-3 pr-2 inline-flex items-center justify-center rounded-[8px] bg-[#efd915] hover:bg-[#f0dd35] text-[#121212] font-bold text-[16px] leading-[180%] font-body transition-colors"
              >
                Try for FREE
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Fixed Single-Row Desktop Header on Scroll (60px) */}
      {scrolled && (
        <header className="hidden xl:flex fixed top-0 left-0 right-0 z-50 h-[60px] bg-black/95 backdrop-blur-md border-b border-[#1a1a1a] items-center">
          <div className="w-full px-6 flex items-center justify-between">
            <Link href="/" className="shrink-0 inline-flex items-center">
              <StrongXLogo />
            </Link>

            <nav
              aria-label="Sticky primary"
              className="flex items-center gap-11 text-[16px] font-bold leading-[180%] font-body"
            >
              <Link href="#hero-section" className={navLinkClass}>
                Home
              </Link>
              <Link href="#feature-1" className={navLinkClass}>
                About us
              </Link>
              <ServicesDropdown
                open={stickyServicesOpen}
                onOpenChange={setStickyServicesOpen}
              />
              <Link href="#blog" className={navLinkClass}>
                Blog
              </Link>
              <Link href="#all-branchs" className={navLinkClass}>
                Contact us
              </Link>
            </nav>

            <Link
              href="#sign-up"
              className="w-[128px] h-[36px] pl-3 pr-2 inline-flex items-center justify-center rounded-[8px] bg-[#efd915] hover:bg-[#f0dd35] text-[#121212] font-bold text-[16px] leading-[180%] font-body transition-colors"
            >
              Try for FREE
            </Link>
          </div>
        </header>
      )}

      {/* Mobile & Tablet Header (< 1200px) */}
      <header className="xl:hidden sticky top-0 z-50 w-full h-[60px] bg-black border-b border-[#1a1a1a] px-5 md:px-10 flex items-center justify-between">
        <Link href="/" onClick={() => setMobileOpen(false)}>
          <StrongXLogo />
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="w-10 h-10 flex items-center justify-center text-white cursor-pointer"
        >
          {mobileOpen ? (
            <X className="w-6 h-6 text-[#efd915]" />
          ) : (
            <span className="flex flex-col gap-2 w-6">
              <span className="block h-[2px] w-full bg-white rounded-full" />
              <span className="block h-[2px] w-full bg-white rounded-full" />
            </span>
          )}
        </button>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden fixed inset-x-0 top-[60px] bottom-0 z-40 bg-black/98 backdrop-blur-lg overflow-y-auto px-6 py-8 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="space-y-2 pb-5 border-b border-white/10 text-[14px] font-body text-[#bdbdbd]">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#efd915]" />
                  <span>6 a.m - 9 p.m (Mon - Sun)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#efd915]" />
                  <span>contact@strongx.com</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#efd915]" />
                  <span>+259 (0) 256 215</span>
                </div>
              </div>

              <nav className="flex flex-col gap-4 text-[18px] font-bold font-body">
                <Link
                  href="#hero-section"
                  onClick={() => setMobileOpen(false)}
                  className="text-white hover:text-white"
                >
                  Home
                </Link>
                <Link
                  href="#feature-1"
                  onClick={() => setMobileOpen(false)}
                  className="text-[#dcdcdc] hover:text-white"
                >
                  About us
                </Link>
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className="w-full flex items-center justify-between text-[#dcdcdc] hover:text-white cursor-pointer"
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${
                        mobileServicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileServicesOpen && (
                    <div className="mt-3 ml-4 flex flex-col gap-3 border-l border-white/15 pl-4 text-[16px] font-medium">
                      {SERVICE_LINKS.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="text-[#bdbdbd] hover:text-white"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                <Link
                  href="#blog"
                  onClick={() => setMobileOpen(false)}
                  className="text-[#dcdcdc] hover:text-white"
                >
                  Blog
                </Link>
                <Link
                  href="#all-branchs"
                  onClick={() => setMobileOpen(false)}
                  className="text-[#dcdcdc] hover:text-white"
                >
                  Contact us
                </Link>
              </nav>
            </div>

            <Link
              href="#sign-up"
              onClick={() => setMobileOpen(false)}
              className="mt-8 w-full py-3.5 rounded-lg bg-[#efd915] hover:bg-[#f0dd35] text-[#121212] font-bold font-body text-center text-[16px]"
            >
              Try for FREE
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
