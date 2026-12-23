import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  InstagramIcon,
  LinkedInIcon,
  StrongXLogo,
  XSocialIcon,
  YouTubeIcon,
} from "./Icons";

export default function Footer() {
  return (
    <footer className="w-full bg-black text-[#efefef] pt-16 pb-10 px-6 md:px-10 border-t border-white/10">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14">
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex">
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
                <Link
                  href="/support/terms-of-service"
                  className="hover:text-[#efd915] transition-colors"
                >
                  Terms of service
                </Link>
              </li>
              <li>
                <Link
                  href="/support/privacy-policy"
                  className="hover:text-[#efd915] transition-colors"
                >
                  Privacy policy
                </Link>
              </li>
              <li>
                <Link
                  href="/support/refund-policy"
                  className="hover:text-[#efd915] transition-colors"
                >
                  Refund policy
                </Link>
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
            <Link href="/contact-us" className="text-white hover:text-[#efd915]">
              8 Branches Nationwide
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
