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

export default function HeroSection() {
  return (
    <section
      id="hero-section"
      className="relative w-full h-[780px] md:h-[820px] xl:h-[790px] overflow-hidden bg-black flex items-center justify-center"
    >
      {/* Full-bleed Athlete Background */}
      <Image
        src={HERO_BG.src}
        alt={HERO_BG.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-75"
      />

      {/* Dark Vignette Overlay */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-black/90"
        aria-hidden="true"
      />

      {/* Left Vertical Social Rail */}
      <div className="absolute left-3 sm:left-6 xl:left-8 bottom-8 md:bottom-auto md:top-1/2 md:-translate-y-1/2 z-20 flex flex-col items-center gap-4">
        <div className="hidden md:block w-[1px] h-16 bg-white/30" />
        <span
          className="hidden md:block text-[12px] font-medium tracking-wider text-[#dcdcdc] whitespace-nowrap select-none"
          style={{ writingMode: "vertical-rl" }}
        >
          Follow us:
        </span>
        <div className="flex flex-col items-center gap-2.5">
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="StrongX on X"
            className="w-7 h-7 flex items-center justify-center text-white hover:text-[#efd915] transition-colors"
          >
            <XSocialIcon className="w-6 h-6" color="currentColor" />
          </a>
          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="StrongX on Instagram"
            className="w-7 h-7 flex items-center justify-center text-white hover:text-[#efd915] transition-colors"
          >
            <InstagramIcon className="w-6 h-6" color="currentColor" />
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="StrongX on LinkedIn"
            className="w-7 h-7 flex items-center justify-center text-white hover:text-[#efd915] transition-colors"
          >
            <LinkedInIcon className="w-6 h-6" color="currentColor" />
          </a>
          <a
            href="https://www.youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="StrongX on YouTube"
            className="w-7 h-7 flex items-center justify-center text-white hover:text-[#efd915] transition-colors"
          >
            <YouTubeIcon className="w-6 h-6" color="currentColor" />
          </a>
        </div>
        <div className="hidden md:block w-[1px] h-16 bg-white/30" />
      </div>

      {/* Centered Hero Copy Stack */}
      <div className="relative z-10 max-w-[1160px] mx-auto px-6 text-center flex flex-col items-center">
        {/* Frosted Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.1 }}
          className="mb-5 px-5 py-2 rounded-full bg-white/95 border border-black/85 ring-2 ring-white/35 shadow-[0_0_24px_rgba(255,255,255,0.2)]"
        >
          <span className="font-body text-[14px] md:text-[15px] font-bold text-[#121212]">
            Trusted by 100k+ clients
          </span>
        </motion.div>

        {/* Display H1 */}
        <h1 className="font-display font-black uppercase tracking-normal text-[37px] leading-[115%] sm:text-[64px] md:text-[84px] md:leading-[100%] xl:text-[100px] xl:leading-[100%] select-none">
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
          className="mt-5 max-w-[600px] font-body text-[16px] md:text-[20px] leading-[160%] text-[#efefef]"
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
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#efd915] hover:bg-[#dec912] text-[#121212] font-body font-bold text-[16px] transition-colors"
          >
            <span>See more</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
