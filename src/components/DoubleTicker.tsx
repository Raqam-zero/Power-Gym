"use client";

import React from "react";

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
          <span className="font-display font-black uppercase text-[20px] md:text-[24px] tracking-wide text-[#121212] px-6 md:px-9 whitespace-nowrap">
            {label}
          </span>
          <span
            className="w-2 h-2 rounded-full bg-[#121212] shrink-0"
            aria-hidden="true"
          />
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
      className="relative w-full h-[180px] md:h-[216px] overflow-hidden bg-black flex items-center justify-center pt-10"
    >
      {/* White Ribbon tilted down-right (+2.6deg) */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[125vw] pointer-events-none">
        <div className="w-full bg-white py-3.5 shadow-lg overflow-hidden rotate-[2.6deg]">
          <div className="flex w-max animate-marquee-left">
            <TickerSequence />
            <TickerSequence />
          </div>
        </div>
      </div>

      {/* Yellow Ribbon tilted up-right (-2.6deg) */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[125vw] pointer-events-none">
        <div className="w-full bg-[#efd915] py-3.5 shadow-xl overflow-hidden -rotate-[2.6deg]">
          <div className="flex w-max animate-marquee-right">
            <TickerSequence />
            <TickerSequence />
          </div>
        </div>
      </div>
    </section>
  );
}
