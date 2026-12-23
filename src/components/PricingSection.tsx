"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { ServiceOption, getPricingTiers } from "@/data/strongx";
import { CheckCircleIcon } from "./Icons";

const SERVICE_OPTIONS: ServiceOption[] = [
  "Gym",
  "Yoga",
  "Kickfit",
  "Group-X",
  "Swimming",
];

export default function PricingSection() {
  const [service, setService] = useState<ServiceOption>("Gym");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isAnnual, setIsAnnual] = useState(true);

  const tiers = getPricingTiers(service, isAnnual);

  return (
    <section
      id="pricing"
      className="relative w-full bg-black py-16 md:py-20 px-5 md:px-10 overflow-hidden"
    >
      {/* Giant Faint $ Background Watermarks */}
      <div
        className="absolute inset-0 pointer-events-none select-none overflow-hidden flex items-center justify-around opacity-[0.08] font-display font-black text-[280px] md:text-[380px] text-[#efd915]"
        aria-hidden="true"
      >
        <span>$</span>
        <span className="hidden md:inline">$</span>
        <span className="hidden lg:inline">$</span>
      </div>

      <div className="relative z-10 max-w-[1140px] mx-auto">
        {/* Heading + Controls */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 100, damping: 30 }}
          className="text-center flex flex-col items-center"
        >
          <h2 className="font-display font-black uppercase text-[32px] md:text-[42px] leading-[120%] text-[#efd915]">
            PRICING
          </h2>

          {/* Service Selector */}
          <div className="mt-6 flex items-center gap-3 relative z-30">
            <span className="font-body font-bold text-[15px] text-white">
              Choose service:
            </span>
            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen((o) => !o)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1a1a1a] border border-white/15 hover:border-[#efd915]/60 text-white font-body font-bold text-[15px] cursor-pointer transition-colors"
                aria-expanded={dropdownOpen}
              >
                <span>{service}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-40 rounded-lg bg-[#1a1a1a] border border-white/15 py-1.5 shadow-2xl z-40"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setService(opt);
                          setDropdownOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-[14px] font-body font-medium transition-colors cursor-pointer ${
                          opt === service
                            ? "text-[#efd915] bg-white/5 font-bold"
                            : "text-[#dcdcdc] hover:text-white hover:bg-white/5"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Billing Toggle */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-[14px] font-body">
            <button
              type="button"
              onClick={() => setIsAnnual(false)}
              className={`font-bold transition-colors cursor-pointer ${
                !isAnnual ? "text-white" : "text-[#989898]"
              }`}
            >
              Monthly billing
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={isAnnual}
              aria-label="Toggle annual billing"
              onClick={() => setIsAnnual((v) => !v)}
              className="relative w-12 h-7 rounded-full bg-[#dec912] p-1 flex items-center cursor-pointer transition-colors"
            >
              <motion.span
                layout
                transition={{ type: "spring", stiffness: 700, damping: 60 }}
                className={`w-5 h-5 rounded-full bg-white shadow-md ${
                  isAnnual ? "ml-auto" : "mr-auto"
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => setIsAnnual(true)}
              className={`font-bold transition-colors cursor-pointer ${
                isAnnual ? "text-white" : "text-[#989898]"
              }`}
            >
              Annual Billing
            </button>

            <span className="px-2.5 py-1 rounded bg-[#363105] border border-[#bfad0d]/35 text-[#efd915] font-bold text-[12px]">
              Save 20%
            </span>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div
          className={`mt-12 grid grid-cols-1 gap-8 items-stretch ${
            tiers.length === 2
              ? "md:grid-cols-2 max-w-[760px] mx-auto"
              : "lg:grid-cols-3"
          }`}
        >
          {tiers.map((tier) => {
            const isHighlighted = Boolean(tier.highlighted);
            const isExternal = tier.ctaHref.startsWith("http");

            const cardBody = (
              <div
                className={`h-full rounded-[16px] p-8 flex flex-col justify-between ${
                  isHighlighted
                    ? "bg-[#efd915] text-[#121212]"
                    : "bg-[#121212] text-white"
                }`}
              >
                <div>
                  <h3
                    className={`font-display font-black uppercase text-[20px] md:text-[22px] ${
                      isHighlighted ? "text-[#121212]" : "text-white"
                    }`}
                  >
                    {tier.title}
                  </h3>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span
                      className={`font-display font-black text-[44px] md:text-[48px] leading-none ${
                        isHighlighted ? "text-[#121212]" : "text-[#efd915]"
                      }`}
                    >
                      {tier.price}
                    </span>
                    <span
                      className={`font-body font-bold text-[18px] ${
                        isHighlighted ? "text-[#121212]/80" : "text-[#989898]"
                      }`}
                    >
                      {tier.unit}
                    </span>
                  </div>

                  <ul className="mt-8 space-y-4">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-3">
                        <CheckCircleIcon dark={isHighlighted} />
                        <span
                          className={`font-body text-[15px] ${
                            isHighlighted
                              ? "text-[#121212] font-medium"
                              : "text-[#dcdcdc]"
                          }`}
                        >
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10">
                  {isExternal ? (
                    <a
                      href={tier.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group w-full py-3.5 px-6 rounded-lg bg-[#363105]/85 hover:bg-[#efd915] text-[#efd915] hover:text-[#121212] font-body font-bold text-[15px] inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <span>{tier.ctaText}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  ) : (
                    <Link
                      href={tier.ctaHref}
                      className={`group w-full py-3.5 px-6 rounded-lg font-body font-bold text-[15px] inline-flex items-center justify-center gap-2 transition-colors ${
                        isHighlighted
                          ? "bg-[#121212] hover:bg-black text-white"
                          : "bg-[#363105]/85 hover:bg-[#efd915] text-[#efd915] hover:text-[#121212]"
                      }`}
                    >
                      <span>{tier.ctaText}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                </div>
              </div>
            );

            return (
              <motion.div
                key={`${service}-${tier.title}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className={`rounded-[18px] p-[2px] min-h-[580px] ${
                  isHighlighted
                    ? "bg-[#efd915] shadow-[0_0_50px_rgba(239,217,21,0.22)]"
                    : "pricing-dark-rim"
                }`}
              >
                {cardBody}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
