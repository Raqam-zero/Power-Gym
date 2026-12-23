"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Clock, Mail, Phone, X } from "lucide-react";
import { StrongXLogo } from "./Icons";

const SERVICE_LINKS = [
  { label: "Gym", href: "/gym" },
  { label: "Yoga", href: "/yoga" },
  { label: "Kickfit", href: "/kickfit" },
  { label: "Group-X", href: "/group-x" },
  { label: "Swimming", href: "/swimming" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 110);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Initial Desktop Two-Tier Diagonal Header (110px) */}
      <header className="hidden xl:block relative z-40 w-full h-[110px] bg-black border-b border-white/10">
        <div className="max-w-[1440px] mx-auto h-full flex items-stretch">
          {/* Left Diagonal Logo Zone */}
          <div className="relative w-[36%] pl-10 pr-12 flex items-center bg-black shrink-0">
            <Link href="/" className="relative z-10 inline-flex items-center">
              <StrongXLogo />
            </Link>
            <div
              className="absolute top-0 right-0 h-full w-[1px] bg-white/15 origin-bottom-right"
              style={{ transform: "skewX(24deg)" }}
              aria-hidden="true"
            />
          </div>

          {/* Right Two-Tier Zone */}
          <div className="flex-1 flex flex-col justify-between pr-10">
            {/* Top Contact Tier (50px) */}
            <div className="h-[50px] flex items-center justify-between pl-10 border-b border-white/10 text-[13px] text-[#bdbdbd] font-body">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#efd915]" />
                <span>6 a.m - 9 p.m (Mon - Sun)</span>
              </div>
              <div className="flex items-center gap-8">
                <a
                  href="tel:+2590256215"
                  className="flex items-center gap-2 hover:text-[#efd915] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#efd915]" />
                  <span>+259 (0) 256 215</span>
                </a>
                <a
                  href="mailto:contact@strongx.com"
                  className="flex items-center gap-2 hover:text-[#efd915] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#efd915]" />
                  <span>contact@strongx.com</span>
                </a>
              </div>
            </div>

            {/* Bottom Nav Tier (60px) */}
            <nav
              aria-label="Primary"
              className="h-[60px] flex items-center justify-between pl-10"
            >
              <div className="flex items-center gap-9 text-[15px] font-bold font-body">
                <Link
                  href="/"
                  className={`transition-colors ${
                    isActive("/")
                      ? "text-white"
                      : "text-[#bdbdbd] hover:text-white"
                  }`}
                >
                  Home
                </Link>
                <Link
                  href="/about-us"
                  className={`transition-colors ${
                    isActive("/about-us")
                      ? "text-[#efd915]"
                      : "text-[#bdbdbd] hover:text-white"
                  }`}
                >
                  About us
                </Link>

                {/* Services Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className="flex items-center gap-1.5 text-[#bdbdbd] hover:text-white transition-colors py-2 cursor-pointer"
                    aria-expanded={servicesOpen}
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-150 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.96 }}
                        transition={{ duration: 0.15, ease: [0.44, 0, 0.56, 1] }}
                        className="absolute left-0 top-full pt-1 z-50 w-44"
                      >
                        <div className="bg-[#121212] border border-white/10 rounded-lg py-2 shadow-2xl">
                          {SERVICE_LINKS.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={() => setServicesOpen(false)}
                              className="block px-4 py-2 text-[14px] font-medium text-[#dcdcdc] hover:text-[#efd915] hover:bg-white/5 transition-colors"
                            >
                              {item.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <Link
                  href="/blog"
                  className={`transition-colors ${
                    isActive("/blog")
                      ? "text-[#efd915]"
                      : "text-[#bdbdbd] hover:text-white"
                  }`}
                >
                  Blog
                </Link>
                <Link
                  href="/contact-us"
                  className={`transition-colors ${
                    isActive("/contact-us")
                      ? "text-[#efd915]"
                      : "text-[#bdbdbd] hover:text-white"
                  }`}
                >
                  Contact us
                </Link>
              </div>

              <Link
                href="/#sign-up"
                className="px-6 py-2.5 rounded-lg bg-[#efd915] hover:bg-[#dec912] text-[#121212] font-bold text-[15px] font-body transition-colors"
              >
                Try for FREE
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Sticky Scroll Header on Desktop (60px) */}
      <AnimatePresence>
        {scrolled && (
          <motion.header
            initial={{ y: -64, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -64, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 40 }}
            className="hidden xl:flex fixed top-0 left-0 right-0 z-50 h-[60px] bg-black/95 backdrop-blur-md border-b border-white/10 items-center"
          >
            <div className="w-full max-w-[1440px] mx-auto px-10 flex items-center justify-between">
              <Link href="/" className="inline-flex items-center">
                <StrongXLogo />
              </Link>

              <nav
                aria-label="Sticky primary"
                className="flex items-center gap-9 text-[15px] font-bold font-body"
              >
                <Link
                  href="/"
                  className={`transition-colors ${
                    isActive("/")
                      ? "text-white"
                      : "text-[#bdbdbd] hover:text-white"
                  }`}
                >
                  Home
                </Link>
                <Link
                  href="/about-us"
                  className={`transition-colors ${
                    isActive("/about-us")
                      ? "text-[#efd915]"
                      : "text-[#bdbdbd] hover:text-white"
                  }`}
                >
                  About us
                </Link>
                <div
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    className="flex items-center gap-1.5 text-[#bdbdbd] hover:text-white transition-colors py-2 cursor-pointer"
                  >
                    <span>Services</span>
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {servicesOpen && (
                    <div className="absolute left-0 top-full pt-1 z-50 w-44">
                      <div className="bg-[#121212] border border-white/10 rounded-lg py-2 shadow-2xl">
                        {SERVICE_LINKS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setServicesOpen(false)}
                            className="block px-4 py-2 text-[14px] font-medium text-[#dcdcdc] hover:text-[#efd915] hover:bg-white/5 transition-colors"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <Link
                  href="/blog"
                  className={`transition-colors ${
                    isActive("/blog")
                      ? "text-[#efd915]"
                      : "text-[#bdbdbd] hover:text-white"
                  }`}
                >
                  Blog
                </Link>
                <Link
                  href="/contact-us"
                  className={`transition-colors ${
                    isActive("/contact-us")
                      ? "text-[#efd915]"
                      : "text-[#bdbdbd] hover:text-white"
                  }`}
                >
                  Contact us
                </Link>
              </nav>

              <Link
                href="/#sign-up"
                className="px-6 py-2 rounded-lg bg-[#efd915] hover:bg-[#dec912] text-[#121212] font-bold text-[15px] font-body transition-colors"
              >
                Try for FREE
              </Link>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Mobile & Tablet Header (< 1200px) */}
      <header className="xl:hidden sticky top-0 z-50 w-full h-[60px] bg-black border-b border-white/10 px-5 flex items-center justify-between">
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
              <div className="space-y-2 pb-5 border-b border-white/10 text-[13px] text-[#bdbdbd]">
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
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="text-white hover:text-[#efd915]"
                >
                  Home
                </Link>
                <Link
                  href="/about-us"
                  onClick={() => setMobileOpen(false)}
                  className="text-[#dcdcdc] hover:text-[#efd915]"
                >
                  About us
                </Link>
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className="w-full flex items-center justify-between text-[#dcdcdc] hover:text-[#efd915] cursor-pointer"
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
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="text-[#bdbdbd] hover:text-[#efd915]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                <Link
                  href="/blog"
                  onClick={() => setMobileOpen(false)}
                  className="text-[#dcdcdc] hover:text-[#efd915]"
                >
                  Blog
                </Link>
                <Link
                  href="/contact-us"
                  onClick={() => setMobileOpen(false)}
                  className="text-[#dcdcdc] hover:text-[#efd915]"
                >
                  Contact us
                </Link>
              </nav>
            </div>

            <Link
              href="/#sign-up"
              onClick={() => setMobileOpen(false)}
              className="mt-8 w-full py-3.5 rounded-lg bg-[#efd915] text-[#121212] font-bold text-center text-[16px]"
            >
              Try for FREE
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
