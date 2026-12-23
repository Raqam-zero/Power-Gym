"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FEATURE_1_SLIDES, STATS } from "@/data/strongx";

export default function FeatureOne() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () =>
    setActiveIndex(
      (i) => (i - 1 + FEATURE_1_SLIDES.length) % FEATURE_1_SLIDES.length
    );
  const next = () =>
    setActiveIndex((i) => (i + 1) % FEATURE_1_SLIDES.length);

  const leftIndex =
    (activeIndex - 1 + FEATURE_1_SLIDES.length) % FEATURE_1_SLIDES.length;
  const rightIndex = (activeIndex + 1) % FEATURE_1_SLIDES.length;

  return (
    <section
      id="feature-1"
      className="w-full bg-black pt-6 pb-20 md:pb-24 overflow-hidden"
    >
      <div className="w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 100, damping: 30 }}
          className="px-6 text-center max-w-[820px] mx-auto"
        >
          <h2 className="font-display font-black uppercase text-[28px] sm:text-[36px] md:text-[48px] leading-[120%] text-[#efd915]">
            LET&apos;S US TRANSFORM YOUR
            <span className="block">FITNESS JOURNEY</span>
          </h2>
          <p className="mt-5 font-body text-[16px] md:text-[18px] leading-[160%] text-[#dcdcdc] max-w-[600px] mx-auto">
            We are a leading fitness system in the United State, with 10 years
            of experience in the fitness industry and trusted by over 100.000
            customers.
          </p>
        </motion.div>

        {/* 4 Stat Counters */}
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 30,
            delay: 0.1,
          }}
          className="mt-12 max-w-[1080px] mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 text-center"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="font-display font-black text-[36px] md:text-[48px] leading-[115%] text-[#efd915]">
                {stat.value}
              </span>
              <span className="mt-2 font-body text-[15px] md:text-[17px] text-[#dcdcdc]">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Wide Peeking Carousel (1080x608 center slide + dots inside bottom) */}
        <div className="mt-14 relative w-full flex items-center justify-center">
          <div className="relative w-full flex items-center justify-center gap-6 px-4 md:px-0">
            {/* Left Peeking Slide */}
            <div className="hidden lg:block w-[220px] xl:w-[280px] h-[520px] rounded-lg overflow-hidden opacity-25 shrink-0 -ml-36">
              <Image
                src={FEATURE_1_SLIDES[leftIndex].src}
                alt={FEATURE_1_SLIDES[leftIndex].alt}
                width={FEATURE_1_SLIDES[leftIndex].width}
                height={FEATURE_1_SLIDES[leftIndex].height}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Active Center Slide (1080x608 on desktop) */}
            <div className="relative w-full max-w-[1080px] aspect-[1080/608] rounded-xl overflow-hidden bg-[#121212] shrink-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0.4, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 500, damping: 60 }}
                  className="w-full h-full"
                >
                  <Image
                    src={FEATURE_1_SLIDES[activeIndex].src}
                    alt={FEATURE_1_SLIDES[activeIndex].alt}
                    width={FEATURE_1_SLIDES[activeIndex].width}
                    height={FEATURE_1_SLIDES[activeIndex].height}
                    loading="eager"
                    sizes="(max-width: 1080px) 100vw, 1080px"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Left / Right Controls */}
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 flex items-center justify-center transition-colors cursor-pointer"
              >
                <Image
                  src="/images/6tTbkXggWgQCAJ4DO2QEdXXmgM.svg"
                  alt="Back"
                  width={20}
                  height={20}
                  loading="eager"
                  unoptimized
                />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 flex items-center justify-center transition-colors cursor-pointer"
              >
                <Image
                  src="/images/11KSGbIZoRSg4pjdnUoif6MKHI.svg"
                  alt="Next"
                  width={20}
                  height={20}
                  loading="eager"
                  unoptimized
                />
              </button>

              {/* Pagination Dots Overlaid Inside Bottom of Active Slide */}
              <div className="absolute bottom-4 md:bottom-5 left-1/2 -translate-x-1/2 z-10 flex items-center justify-center gap-2.5 px-3 py-1.5 rounded-full bg-black/35 backdrop-blur-sm">
                {FEATURE_1_SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                      idx === activeIndex
                        ? "bg-white"
                        : "bg-white/40 hover:bg-white/75"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right Peeking Slide */}
            <div className="hidden lg:block w-[220px] xl:w-[280px] h-[520px] rounded-lg overflow-hidden opacity-25 shrink-0 -mr-36">
              <Image
                src={FEATURE_1_SLIDES[rightIndex].src}
                alt={FEATURE_1_SLIDES[rightIndex].alt}
                width={FEATURE_1_SLIDES[rightIndex].width}
                height={FEATURE_1_SLIDES[rightIndex].height}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
