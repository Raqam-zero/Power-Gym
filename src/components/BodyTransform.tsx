"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { TRANSFORMATIONS } from "@/data/strongx";
import {
  CircularBadgeText,
  StrongXEmblem,
  StrongXGlyphOnly,
} from "./Icons";

export default function BodyTransform() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TRANSFORMATIONS[activeIndex];

  const prev = () =>
    setActiveIndex((i) => (i - 1 + TRANSFORMATIONS.length) % TRANSFORMATIONS.length);
  const next = () =>
    setActiveIndex((i) => (i + 1) % TRANSFORMATIONS.length);

  return (
    <section
      id="body-transform-desktop"
      className="relative w-full bg-black py-20 md:py-24 px-6 lg:px-10 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 100, damping: 30 }}
          className="text-center max-w-[820px] mx-auto mb-14"
        >
          <h2 className="font-display font-black uppercase text-[28px] sm:text-[36px] md:text-[46px] leading-[120%] text-white">
            LET’S SEE OUR STUDENTS
            <span className="block text-[#efd915]">HAVE TRANSFORMED</span>
          </h2>
        </motion.div>

        {/* Carousel Shell */}
        <div className="relative flex items-center justify-center">
          {/* Left Arrow */}
          <button
            type="button"
            onClick={prev}
            aria-label="Previous transformation"
            className="hidden md:flex w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 items-center justify-center shrink-0 mr-4 lg:mr-8 transition-colors cursor-pointer z-20"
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

          {/* Main Slide Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ type: "spring", stiffness: 450, damping: 55 }}
              className="w-full max-w-[1160px] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
            >
              {/* Left Info + Watermark */}
              <div className="lg:col-span-5 relative py-6">
                <div
                  className="absolute -left-16 -top-8 w-[420px] h-[360px] opacity-[0.07] pointer-events-none select-none"
                  aria-hidden="true"
                >
                  <StrongXGlyphOnly color="#efd915" />
                </div>

                <div className="relative z-10 space-y-8">
                  <div className="flex items-stretch gap-5">
                    <div className="w-[3px] bg-[#efd915] rounded-full shrink-0" />
                    <div className="grid grid-cols-2 gap-x-8 gap-y-2 font-body">
                      <span className="text-[22px] font-bold text-[#989898]">
                        Name:
                      </span>
                      <span className="text-[22px] font-bold text-[#efefef]">
                        {current.name}
                      </span>
                      <span className="text-[22px] font-bold text-[#989898]">
                        Age:
                      </span>
                      <span className="text-[22px] font-bold text-[#efefef]">
                        {current.age}
                      </span>
                    </div>
                  </div>

                  {/* Comparison Table */}
                  <div className="max-w-[380px]">
                    <div className="grid grid-cols-3 items-center pb-4 border-b border-white/15 text-[15px] font-body">
                      <div>
                        <span className="inline-block px-3.5 py-1.5 border border-white/30 text-[#efefef] font-medium">
                          {current.duration}
                        </span>
                      </div>
                      <span className="text-[#989898] text-center">Before</span>
                      <span className="text-[#989898] text-center">After</span>
                    </div>

                    <div className="grid grid-cols-3 items-center py-5 text-[15px] font-body">
                      <span className="text-[#989898]">Weight</span>
                      <div className="text-center">
                        <span className="font-display font-black text-[26px] text-white">
                          {current.beforeWeight}
                        </span>
                        <span className="ml-1 text-[#bdbdbd] text-[14px]">kg</span>
                      </div>
                      <div className="text-center">
                        <span className="font-display font-black text-[26px] text-white">
                          {current.afterWeight}
                        </span>
                        <span className="ml-1 text-[#bdbdbd] text-[14px]">kg</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 items-center py-3 text-[15px] font-body">
                      <span className="text-[#989898]">Body fast</span>
                      <div className="text-center">
                        <span className="font-display font-black text-[26px] text-white">
                          {current.beforeBodyFat}
                        </span>
                        <span className="ml-1 text-[#bdbdbd] text-[14px]">%</span>
                      </div>
                      <div className="text-center">
                        <span className="font-display font-black text-[26px] text-white">
                          {current.afterBodyFat}
                        </span>
                        <span className="ml-1 text-[#bdbdbd] text-[14px]">%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side-by-Side Before & After Photos */}
              <div className="lg:col-span-7 relative grid grid-cols-2 gap-4 sm:gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-full aspect-[3/4] rounded-md overflow-hidden bg-[#121212]">
                    <Image
                      src={current.beforeImage.src}
                      alt={current.beforeImage.alt}
                      width={current.beforeImage.width}
                      height={current.beforeImage.height}
                      loading="eager"
                      sizes="(max-width: 768px) 45vw, 296px"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="mt-4 font-display font-black uppercase text-[20px] md:text-[24px] text-[#efd915]">
                    BEFORE
                  </span>
                </div>

                <div className="relative flex flex-col items-center">
                  {/* Rotating Circular Stamp */}
                  <div
                    className="hidden sm:flex absolute -top-12 -right-10 z-20 w-[154px] h-[154px] items-center justify-center pointer-events-none"
                    aria-hidden="true"
                  >
                    <CircularBadgeText />
                    <div className="absolute w-14 h-14 rounded-full bg-[#efd915]/85 flex items-center justify-center shadow-lg">
                      <StrongXEmblem className="w-9 h-8" color="#121212" />
                    </div>
                  </div>

                  <div className="w-full aspect-[3/4] rounded-md overflow-hidden bg-[#121212]">
                    <Image
                      src={current.afterImage.src}
                      alt={current.afterImage.alt}
                      width={current.afterImage.width}
                      height={current.afterImage.height}
                      loading="eager"
                      sizes="(max-width: 768px) 45vw, 296px"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="mt-4 font-display font-black uppercase text-[20px] md:text-[24px] text-[#efd915]">
                    AFTER
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={next}
            aria-label="Next transformation"
            className="hidden md:flex w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 items-center justify-center shrink-0 ml-4 lg:ml-8 transition-colors cursor-pointer z-20"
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
        </div>

        {/* Mobile Arrows + Pagination Dots */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous transformation"
            className="md:hidden w-9 h-9 rounded-full bg-white/15 flex items-center justify-center cursor-pointer"
          >
            <Image
              src="/images/6tTbkXggWgQCAJ4DO2QEdXXmgM.svg"
              alt="Back"
              width={18}
              height={18}
              loading="eager"
              unoptimized
            />
          </button>
          <div className="flex items-center gap-2.5">
            {TRANSFORMATIONS.map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View ${t.name}`}
                className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                  idx === activeIndex ? "bg-white" : "bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            aria-label="Next transformation"
            className="md:hidden w-9 h-9 rounded-full bg-white/15 flex items-center justify-center cursor-pointer"
          >
            <Image
              src="/images/11KSGbIZoRSg4pjdnUoif6MKHI.svg"
              alt="Next"
              width={18}
              height={18}
              loading="eager"
              unoptimized
            />
          </button>
        </div>
      </div>
    </section>
  );
}
