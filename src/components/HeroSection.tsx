"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HERO_BG } from "@/data/strongx";
import {
  InstagramIcon,
  LinkedInIcon,
  XSocialIcon,
  YouTubeIcon,
} from "./Icons";

function SocialIconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group relative w-8 h-8 overflow-hidden flex items-center justify-center text-white"
    >
      <span className="flex items-center justify-center w-8 h-8 transition-transform duration-300 ease-out group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0"
      >
        {children}
      </span>
    </a>
  );
}

export default function HeroSection() {
  return (
    <section
      id="hero-section"
      className="relative w-full h-[calc(100vh-60px)] xl:h-[calc(100vh-110px)] min-h-[600px] overflow-hidden bg-black flex flex-col items-center justify-center"
    >
      {/* Full-bleed Athlete Background */}
      <Image
        src={HERO_BG.src}
        alt={HERO_BG.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-85"
      />

      {/* Balanced Dark Vignette Overlay preserving athlete highlight on right */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75"
        aria-hidden="true"
      />

      {/* Left Vertical Social Rail */}
      <div className="absolute left-4 sm:left-6 xl:left-10 bottom-8 md:bottom-auto md:top-1/2 md:-translate-y-1/2 z-20 flex flex-col items-center gap-4">
        <div className="hidden md:block w-[1px] h-[88px] bg-white/30" />
        <span
          className="hidden md:block font-body text-[20px] font-normal leading-[32px] text-white whitespace-nowrap select-none"
          style={{ writingMode: "vertical-rl" }}
        >
          Follow us:
        </span>
        <div className="flex flex-col items-center gap-2">
          <SocialIconLink href="https://twitter.com" label="StrongX on X">
            <XSocialIcon className="w-6 h-6" color="currentColor" />
          </SocialIconLink>
          <SocialIconLink
            href="https://www.instagram.com"
            label="StrongX on Instagram"
          >
            <InstagramIcon className="w-6 h-6" color="currentColor" />
          </SocialIconLink>
          <SocialIconLink
            href="https://www.linkedin.com"
            label="StrongX on LinkedIn"
          >
            <LinkedInIcon className="w-6 h-6" color="currentColor" />
          </SocialIconLink>
          <SocialIconLink
            href="https://www.youtube.com"
            label="StrongX on YouTube"
          >
            <YouTubeIcon className="w-6 h-6" color="currentColor" />
          </SocialIconLink>
        </div>
        <div className="hidden md:block w-[1px] h-[88px] bg-white/30" />
      </div>

      {/* Centered Hero Copy Stack */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 text-center flex flex-col items-center justify-center">
        {/* Animated Rotating-Border Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.1 }}
          className="relative mb-[18px] p-[2px] rounded-full overflow-hidden bg-white/20 shadow-[0_0_24px_rgba(255,255,255,0.2)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 w-[280px] h-[280px] -translate-x-1/2 -translate-y-1/2 animate-[spin_4s_linear_infinite]"
            style={{
              background:
                "conic-gradient(from 0deg, transparent 0deg, transparent 250deg, rgba(255,255,255,0.95) 310deg, #ffffff 340deg, transparent 360deg)",
            }}
          />
          <div className="relative px-6 py-2 rounded-full bg-white/95 border border-black/85">
            <span className="font-body text-[15px] md:text-[16px] font-bold leading-[28.8px] text-[#121212] select-none">
              Trusted by 100k+ clients
            </span>
          </div>
        </motion.div>

        {/* Display H1 */}
        <h1 className="font-display font-black uppercase tracking-normal text-[37px] leading-[115%] sm:text-[64px] md:text-[84px] md:leading-[100%] xl:text-[100px] xl:leading-[100px] select-none">
          <motion.span
            initial={{ opacity: 0, x: -90 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.15 }}
            className="block text-white"
          >
            TRANSFORM
          </motion.span>
          <motion.span
            initial={{ opacity: 0, x: 90 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.25 }}
            className="block text-[#efd915]"
          >
            BODY AND MIND
          </motion.span>
          <motion.span
            initial={{ opacity: 0, x: -90 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.35 }}
            className="block text-white"
          >
            AT STRONGX
          </motion.span>
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.45 }}
          className="mt-4 max-w-[540px] font-body text-[16px] md:text-[20px] font-normal leading-[160%] text-[#efefef]"
        >
          With ten years of experience in the health and wellness industry, our
          fitness solution continues to be a top option throughout the U.S.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.55 }}
          className="mt-7"
        >
          <Link
            href="#our-services"
            className="group w-[152px] h-[48px] pl-3 pr-2 inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#efd915] hover:bg-[#f0dd35] text-[#121212] font-body font-bold text-[16px] leading-[28.8px] overflow-hidden transition-all duration-300"
          >
            <span className="transition-transform duration-300 ease-out group-hover:translate-x-2">
              See more
            </span>
            <ArrowRight className="w-4 h-4 shrink-0 transition-all duration-300 ease-out group-hover:translate-x-4 group-hover:opacity-0" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
