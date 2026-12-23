"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { TESTIMONIALS, TESTIMONIALS_BG } from "@/data/strongx";
import { StarIcon } from "./Icons";

export default function Testimonials() {
  const repeated = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      id="testimonials"
      className="relative w-full bg-[#121212] py-16 md:py-24 overflow-hidden"
    >
      {/* Full-bleed Background */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src={TESTIMONIALS_BG.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-black/65" />
      </div>

      <div className="relative z-10">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 100, damping: 30 }}
          className="px-6 text-center font-display font-black uppercase text-[32px] md:text-[42px] leading-[120%] text-white mb-12"
        >
          WHAT PEOPLE SAY
        </motion.h2>

        {/* Infinite Marquee */}
        <div className="w-full overflow-hidden">
          <div className="flex w-max gap-6 px-3 animate-testimonials">
            {repeated.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="relative w-[340px] sm:w-[580px] md:w-[640px] sm:h-[296px] rounded-xl overflow-hidden bg-[#121212]/95 border border-white/10 flex flex-col sm:flex-row shrink-0 shadow-2xl"
              >
                {/* Portrait */}
                <div className="relative w-full sm:w-[256px] h-[220px] sm:h-full shrink-0 bg-[#1a1a1a]">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    loading="eager"
                    sizes="(max-width: 640px) 340px, 256px"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Quote Content */}
                <div className="relative flex-1 p-6 sm:p-8 flex flex-col justify-between">
                  <span
                    className="absolute right-6 bottom-2 font-display font-black text-[120px] leading-none text-[#efd915]/[0.07] select-none pointer-events-none"
                    aria-hidden="true"
                  >
                    “
                  </span>

                  <div>
                    <div className="flex items-center gap-1.5 mb-4">
                      {Array.from({ length: 5 }).map((_, starIdx) => (
                        <StarIcon key={starIdx} className="w-5 h-5" />
                      ))}
                    </div>
                    <p className="font-jakarta text-[14px] sm:text-[15px] leading-[170%] text-[#dcdcdc]">
                      {item.quote}
                    </p>
                  </div>

                  <div className="mt-5 pt-2 relative z-10">
                    <p className="font-body font-bold text-[16px] text-white">
                      {item.name}
                    </p>
                    <p className="font-body text-[13px] text-[#989898]">
                      — {item.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
