"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQS } from "@/data/strongx";
import { StrongXGlyphOnly } from "./Icons";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="relative w-full bg-[#f0dd35] text-[#121212] py-16 md:py-20 px-5 overflow-hidden"
    >
      {/* Subtle Top-Right & Bottom-Left Watermarks */}
      <div
        className="absolute -top-24 -right-24 w-[420px] h-[380px] pointer-events-none select-none opacity-65"
        aria-hidden="true"
      >
        <StrongXGlyphOnly color="#e5d12a" />
      </div>
      <div
        className="absolute -bottom-32 -left-24 w-[520px] h-[460px] pointer-events-none select-none opacity-65"
        aria-hidden="true"
      >
        <StrongXGlyphOnly color="#e5d12a" />
      </div>

      <div className="relative z-10 max-w-[696px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 100, damping: 30 }}
          className="text-center font-display font-black uppercase text-[30px] sm:text-[36px] md:text-[42px] leading-[125%] text-[#121212] mb-10"
        >
          FREQUENTLY
          <span className="block">ASKED QUESTIONS</span>
        </motion.h2>

        <div className="space-y-4">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-xl border border-black/15 bg-[#f0dd35]/70 backdrop-blur-sm overflow-hidden transition-colors hover:border-black/35"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center gap-4 text-left cursor-pointer"
                >
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                    className="shrink-0 text-[#121212]"
                  >
                    <Plus className="w-5 h-5 stroke-[2]" />
                  </motion.span>
                  <span className="font-body font-bold text-[15px] sm:text-[16px] text-[#121212] leading-[150%]">
                    {item.question}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 55 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pl-14 sm:pl-[60px] font-body text-[14px] sm:text-[15px] leading-[170%] text-[#1a1a1a]">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
