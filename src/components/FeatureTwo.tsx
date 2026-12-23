"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Dumbbell, Droplets, Lock } from "lucide-react";
import { FEATURE_2_BG, FEATURE_2_ITEMS, FEATURE_2_SLIDES } from "@/data/strongx";

function FacilityIcon({ type }: { type: "equipment" | "shower" | "locker" }) {
  if (type === "equipment") return <Dumbbell className="w-5 h-5 text-[#efd915]" />;
  if (type === "shower") return <Droplets className="w-5 h-5 text-[#efd915]" />;
  return <Lock className="w-5 h-5 text-[#efd915]" />;
}

export default function FeatureTwo() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevIndex = (activeIndex - 1 + FEATURE_2_SLIDES.length) % FEATURE_2_SLIDES.length;
  const nextIndex = (activeIndex + 1) % FEATURE_2_SLIDES.length;

  return (
    <section
      id="feature-2"
      className="relative w-full bg-black py-20 md:py-24 px-6 lg:px-10 overflow-hidden"
    >
      {/* Subtle Background Photo */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src={FEATURE_2_BG.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-left opacity-25"
        />
        <div className="absolute inset-0 bg-black/75" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: "spring", stiffness: 100, damping: 30 }}
          className="lg:col-span-6 space-y-8"
        >
          <h2 className="font-display font-black uppercase text-[30px] sm:text-[36px] md:text-[42px] leading-[125%] text-white">
            5-STAR PREMIUM
            <span className="block text-[#efd915]">FITNESS CENTER</span>
          </h2>

          <div className="space-y-6">
            {FEATURE_2_ITEMS.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 30,
                  delay: idx * 0.1,
                }}
                className="flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-lg bg-[#363105]/80 border border-[#bfad0d]/35 flex items-center justify-center shrink-0">
                  <FacilityIcon type={item.icon} />
                </div>
                <p className="font-body text-[16px] leading-[165%] text-[#dcdcdc] max-w-[440px]">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Facility Vertical Peeking Stack / Carousel */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ type: "spring", stiffness: 100, damping: 30 }}
          className="lg:col-span-6 flex flex-col items-center"
        >
          <div className="relative w-full max-w-[560px]">
            {/* Faint top peeking slide */}
            <div className="hidden md:block mx-auto w-[85%] h-14 overflow-hidden rounded-t-lg opacity-20 mb-2">
              <Image
                src={FEATURE_2_SLIDES[prevIndex].src}
                alt=""
                width={FEATURE_2_SLIDES[prevIndex].width}
                height={FEATURE_2_SLIDES[prevIndex].height}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Active Slide */}
            <div className="relative w-full h-[260px] sm:h-[340px] rounded-xl overflow-hidden bg-[#121212] border border-white/10 shadow-2xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0.35, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0.35, y: -16 }}
                  transition={{ type: "spring", stiffness: 450, damping: 50 }}
                  className="w-full h-full"
                >
                  <Image
                    src={FEATURE_2_SLIDES[activeIndex].src}
                    alt={FEATURE_2_SLIDES[activeIndex].alt}
                    width={FEATURE_2_SLIDES[activeIndex].width}
                    height={FEATURE_2_SLIDES[activeIndex].height}
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={() => setActiveIndex(prevIndex)}
                aria-label="Previous facility photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 flex items-center justify-center transition-colors cursor-pointer"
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
              <button
                type="button"
                onClick={() => setActiveIndex(nextIndex)}
                aria-label="Next facility photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 flex items-center justify-center transition-colors cursor-pointer"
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

            {/* Faint bottom peeking slide */}
            <div className="hidden md:block mx-auto w-[85%] h-14 overflow-hidden rounded-b-lg opacity-20 mt-2">
              <Image
                src={FEATURE_2_SLIDES[nextIndex].src}
                alt=""
                width={FEATURE_2_SLIDES[nextIndex].width}
                height={FEATURE_2_SLIDES[nextIndex].height}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
