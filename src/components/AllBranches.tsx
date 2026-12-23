"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, MapPin, Minus, Phone, Plus } from "lucide-react";
import { BRANCHES } from "@/data/strongx";

export default function AllBranches() {
  const [selectedId, setSelectedId] = useState(BRANCHES[0].id);
  const [zoom, setZoom] = useState(1);

  const selected = BRANCHES.find((b) => b.id === selectedId) ?? BRANCHES[0];

  const idx = BRANCHES.findIndex((b) => b.id === selected.id);
  const panX = ((idx % 4) - 1.5) * 32;
  const panY = (Math.floor(idx / 4) - 0.5) * 28;

  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${selected.lat},${selected.lng}`;

  return (
    <section
      id="all-branchs"
      className="w-full bg-black py-12 md:py-24 px-5 md:px-10"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 100, damping: 30 }}
          className="text-center max-w-[530px] mx-auto mb-12"
        >
          <h2 className="font-display font-black uppercase text-[32px] md:text-[48px] leading-[120%] text-[#efd915]">
            ALL BRANCHS
          </h2>
          <p className="mt-4 font-body text-[16px] md:text-[18px] leading-[160%] text-[#dcdcdc]">
            We have 8 branchs across the United States for your convenience to
            choose the one closest to you.
          </p>
        </motion.div>

        {/* Two-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Branch List */}
          <div className="lg:col-span-6 max-h-[656px] overflow-y-auto branches-scroll pr-2 space-y-4">
            {BRANCHES.map((branch) => {
              const active = branch.id === selected.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setSelectedId(branch.id)}
                  className={`w-full text-left flex flex-col sm:flex-row items-stretch rounded-xl overflow-hidden transition-all cursor-pointer border ${
                    active
                      ? "bg-[#363105]/45 border-[#efd915]"
                      : "bg-[#121212] border-white/10 hover:border-white/25"
                  }`}
                >
                  <div className="relative w-full sm:w-[192px] h-[150px] sm:h-[144px] shrink-0 bg-[#1a1a1a]">
                    <Image
                      src={branch.image.src}
                      alt={branch.image.alt}
                      width={branch.image.width}
                      height={branch.image.height}
                      loading="eager"
                      sizes="(max-width: 640px) 100vw, 192px"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4 sm:p-5 flex flex-col justify-center gap-2">
                    <h3
                      className={`font-body font-bold text-[19px] md:text-[21px] ${
                        active ? "text-[#efefef]" : "text-[#dcdcdc]"
                      }`}
                    >
                      {branch.name}
                    </h3>
                    <div className="flex items-center gap-2.5 text-[14px] text-[#bdbdbd]">
                      <Phone className="w-4 h-4 text-[#efd915] shrink-0" />
                      <span>{branch.phone}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-[14px] text-[#bdbdbd]">
                      <MapPin className="w-4 h-4 text-[#efd915] shrink-0" />
                      <span>{branch.address}</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Interactive Stylized Map */}
          <div className="lg:col-span-6 relative h-[420px] lg:h-[656px] rounded-2xl overflow-hidden border border-white/15 bg-[#9ecbe0]">
            <svg
              viewBox="0 0 800 800"
              className="w-full h-full object-cover transition-transform duration-500 ease-out"
              style={{
                transform: `scale(${zoom}) translate(${panX}px, ${panY}px)`,
              }}
              aria-label={`Map showing ${selected.name}`}
            >
              <rect width="800" height="800" fill="#9bc7dd" />
              <path
                d="M 180 0 L 800 0 L 800 800 L 340 800 L 290 660 L 180 580 L 130 430 L 210 310 L 150 180 Z"
                fill="#e9ecef"
              />
              <rect x="310" y="340" width="120" height="105" rx="8" fill="#bce0be" />
              <rect x="470" y="540" width="140" height="90" rx="8" fill="#bce0be" />
              <rect x="240" y="130" width="95" height="75" rx="8" fill="#bce0be" />

              <g stroke="#ffffff" strokeWidth="5" opacity="0.9">
                <line x1="160" y1="160" x2="780" y2="380" />
                <line x1="140" y1="260" x2="760" y2="480" />
                <line x1="140" y1="370" x2="760" y2="590" />
                <line x1="180" y1="490" x2="740" y2="690" />
                <line x1="250" y1="40" x2="180" y2="620" />
                <line x1="360" y1="20" x2="290" y2="720" />
                <line x1="480" y1="20" x2="410" y2="760" />
                <line x1="600" y1="20" x2="530" y2="780" />
                <line x1="710" y1="20" x2="640" y2="790" />
              </g>

              <g stroke="#f6cf70" strokeWidth="10" fill="none">
                <path d="M 650 0 C 610 220, 620 450, 740 800" />
                <path d="M 190 90 L 790 290" />
              </g>

              <g fill="#5b6570" fontSize="14" fontFamily="sans-serif" fontWeight="600">
                <text x="390" y="290" transform="rotate(20 390 290)">
                  Pioneer St
                </text>
                <text x="330" y="400">StrongX Park</text>
                <text x="485" y="592">Fitness Basin</text>
                <text x="640" y="260" transform="rotate(-80 640 260)">
                  Interstate 478
                </text>
              </g>
            </svg>

            {/* Center Location Pin */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <motion.div
                key={selected.id}
                initial={{ scale: 0.6, y: -18, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 450, damping: 24 }}
                className="flex flex-col items-center -mt-12"
              >
                <div className="px-3.5 py-1.5 rounded-lg bg-[#121212] text-white shadow-xl border border-[#efd915]/60 mb-2 text-center">
                  <p className="font-body font-bold text-[13px] text-[#efd915]">
                    {selected.name}
                  </p>
                  <p className="font-body text-[11px] text-[#dcdcdc]">
                    {selected.fullAddress}
                  </p>
                </div>
                <div className="w-9 h-9 rounded-full bg-[#d9383a] border-[3px] border-white shadow-xl flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-white" />
                </div>
              </motion.div>
            </div>

            {/* Map Controls */}
            <div className="absolute top-4 right-4 flex flex-col gap-2 z-10">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.5, +(z + 0.15).toFixed(2)))}
                aria-label="Zoom in map"
                className="w-9 h-9 rounded-lg bg-white text-[#121212] shadow-md hover:bg-[#efd915] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.9, +(z - 0.15).toFixed(2)))}
                aria-label="Zoom out map"
                className="w-9 h-9 rounded-lg bg-white text-[#121212] shadow-md hover:bg-[#efd915] flex items-center justify-center transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
            </div>

            {/* Bottom Branch Info Bar */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 bg-black/85 backdrop-blur-md text-white px-4 py-3 rounded-xl border border-white/10">
              <div className="min-w-0">
                <p className="font-body font-bold text-[14px] truncate text-[#efd915]">
                  {selected.name}
                </p>
                <p className="font-body text-[12px] text-[#bdbdbd] truncate">
                  {selected.lat.toFixed(4)}, {selected.lng.toFixed(4)} · {selected.fullAddress}
                </p>
              </div>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#efd915] hover:bg-[#dec912] text-[#121212] font-body font-bold text-[12px] transition-colors"
              >
                <span>Open Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
