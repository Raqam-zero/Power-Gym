"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { BRANCHES } from "@/data/strongx";

export default function AllBranches() {
  const [selectedId, setSelectedId] = useState(BRANCHES[0].id);
  const selected = BRANCHES.find((b) => b.id === selectedId) ?? BRANCHES[0];

  const embedMapUrl = `https://maps.google.com/maps?q=${selected.lat},${selected.lng}&z=15&output=embed`;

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

        {/* Unified Two-Column Container (matching StrongX 1280x656 split) */}
        <div className="rounded-2xl overflow-hidden bg-[#121212]/90 border border-white/10 grid grid-cols-1 lg:grid-cols-12">
          {/* Left Branch List */}
          <div className="lg:col-span-6 h-[420px] lg:h-[656px] overflow-y-auto branches-scroll p-4 sm:p-6 space-y-4">
            {BRANCHES.map((branch) => {
              const active = branch.id === selected.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => setSelectedId(branch.id)}
                  className={`w-full text-left flex flex-col sm:flex-row items-stretch rounded-xl overflow-hidden transition-all cursor-pointer border ${
                    active
                      ? "bg-[#363105]/55 border-[#efd915]"
                      : "bg-[#161616] border-white/10 hover:border-white/25"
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

          {/* Right Embedded Google Map */}
          <div className="lg:col-span-6 relative h-[380px] lg:h-[656px] bg-[#1a1a1a]">
            <iframe
              key={selected.id}
              title={`Map of ${selected.name}`}
              src={embedMapUrl}
              loading="eager"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
