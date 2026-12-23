"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, X } from "lucide-react";
import { SUPPORT_DOCS } from "@/data/strongx";
import {
  InstagramIcon,
  LinkedInIcon,
  StrongXLogo,
  XSocialIcon,
  YouTubeIcon,
} from "./Icons";

type SupportSlug = "terms-of-service" | "privacy-policy" | "refund-policy";

export default function Footer() {
  const [activeDocSlug, setActiveDocSlug] = useState<SupportSlug | null>(null);
  const activeDoc = activeDocSlug ? SUPPORT_DOCS[activeDocSlug] : null;

  return (
    <footer className="w-full bg-black text-[#efefef] pt-16 pb-10 px-6 md:px-10 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14">
          <div className="lg:col-span-4 space-y-5">
            <Link href="#hero-section" className="inline-flex">
              <StrongXLogo />
            </Link>
            <p className="font-body text-[14px] leading-[175%] text-[#bdbdbd] max-w-[320px]">
              We are a leading fitness system in the United State, with 10 years
              of experience in the fitness industry and trusted by over 100.000
              customers.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-body font-bold text-[18px] text-white">
              Support
            </h3>
            <ul className="space-y-3 font-body text-[14px] text-[#bdbdbd]">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveDocSlug("terms-of-service")}
                  className="hover:text-[#efd915] transition-colors cursor-pointer"
                >
                  Terms of service
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveDocSlug("privacy-policy")}
                  className="hover:text-[#efd915] transition-colors cursor-pointer"
                >
                  Privacy policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveDocSlug("refund-policy")}
                  className="hover:text-[#efd915] transition-colors cursor-pointer"
                >
                  Refund policy
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-body font-bold text-[18px] text-white">
              Contact
            </h3>
            <ul className="space-y-3.5 font-body text-[14px] text-[#bdbdbd]">
              <li>
                <a
                  href="tel:+2590256215"
                  className="flex items-center gap-3 hover:text-[#efd915] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#efd915] shrink-0" />
                  <span>+259 (0) 256 215</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@strongx.com"
                  className="flex items-center gap-3 hover:text-[#efd915] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#efd915] shrink-0" />
                  <span>contact@strongx.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#efd915] shrink-0 mt-0.5" />
                <span>123 Main Street, Cityville, Stateville, ZIP Code</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4 lg:flex lg:flex-col lg:items-end">
            <h3 className="font-body font-bold text-[18px] text-white">
              Social media
            </h3>
            <div className="flex items-center gap-2.5">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="StrongX on X"
                className="w-8 h-8 rounded bg-white hover:bg-[#efd915] flex items-center justify-center transition-colors"
              >
                <XSocialIcon className="w-6 h-6" color="#121212" />
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="StrongX on Instagram"
                className="w-8 h-8 rounded bg-white hover:bg-[#efd915] flex items-center justify-center transition-colors"
              >
                <InstagramIcon className="w-6 h-6" color="#121212" />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="StrongX on LinkedIn"
                className="w-8 h-8 rounded bg-white hover:bg-[#efd915] flex items-center justify-center transition-colors"
              >
                <LinkedInIcon className="w-6 h-6" color="#121212" />
              </a>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="StrongX on YouTube"
                className="w-8 h-8 rounded bg-white hover:bg-[#efd915] flex items-center justify-center transition-colors"
              >
                <YouTubeIcon className="w-6 h-6" color="#121212" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-[13px] text-[#989898]">
          <p>© Copyright 2024. All rights Reserved</p>
          <p>
            StrongX Fitness ·{" "}
            <Link href="#all-branchs" className="text-white hover:text-[#efd915]">
              8 Branches Nationwide
            </Link>
          </p>
        </div>
      </div>

      {/* In-Page Support Document Modal */}
      {activeDoc && (
        <div
          onClick={() => setActiveDocSlug(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[680px] max-h-[85vh] overflow-y-auto rounded-2xl bg-[#121212] border border-white/15 p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActiveDocSlug(null)}
              aria-label="Close document"
              className="sticky top-0 ml-auto w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-display font-black uppercase text-[24px] text-[#efd915]">
              {activeDoc.title}
            </h3>
            <p className="mt-1 font-body text-[13px] text-[#989898]">
              {activeDoc.effectiveDate}
            </p>
            <p className="mt-4 font-body text-[15px] leading-[170%] text-[#dcdcdc]">
              {activeDoc.intro}
            </p>

            <div className="mt-6 space-y-5 font-body text-[14px] leading-[170%] text-[#dcdcdc]">
              {activeDoc.sections.map((sec) => (
                <div key={sec.heading} className="space-y-2">
                  <h4 className="font-bold text-[16px] text-white">
                    {sec.heading}
                  </h4>
                  <ul className="list-disc pl-5 space-y-1.5">
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
