"use client";

import React from "react";
import { StrongXEmblem } from "./Icons";

const TICKER_ITEMS = ["GYM", "YOGA", "KICKFIT", "GROUP-X", "SWIMMING"];

function TickerSequence() {
  const repeated = [
    ...TICKER_ITEMS,
    ...TICKER_ITEMS,
    ...TICKER_ITEMS,
    ...TICKER_ITEMS,
  ];
  return (
    <div className="flex items-center shrink-0">
      {repeated.map((label, idx) => (
        <div key={`${label}-${idx}`} className="flex items-center shrink-0">
          <span className="font-display font-black uppercase text-[20px] md:text-[24px] tracking-wide text-[#121212] px-6 md:px-8 whitespace-nowrap">
            {label}
          </span>
          <StrongXEmblem className="w-5 h-5 shrink-0" color="#121212" />
        </div>
      ))}
    </div>
  );
}

export default function DoubleTicker() {
  return (
    <section
      id="double-ticker"
      aria-label="StrongX disciplines ticker"
      className="relative w-full h-[180px] md:h-[216px] overflow-hidden bg-black flex items-center justify-center pt-6"
    >
      {/* White Ribbon (-4.5deg) */}
      <div
        className="absolute left-1/2 top-1/2 w-[130vw] -translate-x-1/2 -translate-y-1/2 bg-[#efefef] py-3.5 shadow-lg overflow-hidden"
        style={{ transform: "rotate(-4.5deg)" }}
      >
        <div className="flex w-max animate-marquee-left">
          <TickerSequence />
          <TickerSequence />
        </div>
      </div>

      {/* Yellow Ribbon (+4.5deg) */}
      <div
        className="absolute left-1/2 top-1/2 w-[130vw] -translate-x-1/2 -translate-y-1/2 bg-[#efd915] py-3.5 shadow-xl overflow-hidden"
        style={{ transform: "rotate(4.5deg)" }}
      >
        <div className="flex w-max animate-marquee-right">
          <TickerSequence />
          <TickerSequence />
        </div>
      </div>
    </section>
  );
}
