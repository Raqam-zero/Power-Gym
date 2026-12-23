"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { TRAINERS, TRAINERS_BG, TrainerItem } from "@/data/strongx";
import {
  InstagramIcon,
  LinkedInIcon,
  StrongXGlyphOnly,
  XSocialIcon,
} from "./Icons";

function TrainerCard({
  trainer,
  staggered,
}: {
  trainer: TrainerItem;
  staggered: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 100, damping: 30 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setHovered((prev) => !prev)}
      className={`relative flex items-start gap-4 ${
        staggered ? "lg:mt-28" : ""
      }`}
    >
      {/* Portrait Container */}
      <div className="relative w-full max-w-[417px] aspect-[417/600] rounded-sm overflow-visible bg-[#121212] cursor-pointer">
        <div className="w-full h-full overflow-hidden">
          <Image
            src={trainer.image.src}
            alt={trainer.image.alt}
            width={trainer.image.width}
            height={trainer.image.height}
            loading="eager"
            sizes="(max-width: 768px) 90vw, 417px"
            className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
          />
        </div>

        {/* Top-Left White Social Buttons */}
        <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
          <a
            href={trainer.socials.x}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${trainer.name} on X`}
            onClick={(e) => e.stopPropagation()}
            className="w-8 h-8 bg-white/90 hover:bg-[#efd915] flex items-center justify-center transition-colors"
          >
            <XSocialIcon className="w-6 h-6" color="#121212" />
          </a>
          <a
            href={trainer.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${trainer.name} on Instagram`}
            onClick={(e) => e.stopPropagation()}
            className="w-8 h-8 bg-white/90 hover:bg-[#efd915] flex items-center justify-center transition-colors"
          >
            <InstagramIcon className="w-6 h-6" color="#121212" />
          </a>
          <a
            href={trainer.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${trainer.name} on LinkedIn`}
            onClick={(e) => e.stopPropagation()}
            className="w-8 h-8 bg-white/90 hover:bg-[#efd915] flex items-center justify-center transition-colors"
          >
            <LinkedInIcon className="w-6 h-6" color="#121212" />
          </a>
        </div>

        {/* Hover Yellow Bio Overlay Card */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 12 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="absolute bottom-6 left-4 right-4 sm:left-auto sm:-right-12 sm:w-[340px] z-30 rounded-xl bg-[#efd915] text-[#121212] p-6 shadow-2xl overflow-hidden"
            >
              <div
                className="absolute -right-6 -bottom-6 w-40 h-36 opacity-25 pointer-events-none"
                aria-hidden="true"
              >
                <StrongXGlyphOnly color="#d8c30f" />
              </div>
              <div className="relative z-10">
                <h3 className="font-display font-black uppercase text-[20px] leading-[125%]">
                  {trainer.name}
                </h3>
                <p className="mt-1 font-body font-bold text-[15px] text-[#121212]">
                  {trainer.role}
                </p>
                <p className="mt-3 font-body text-[14px] leading-[160%] text-[#1a1a1a]">
                  {trainer.bio}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Vertical Rotated Side Role + Name (Yellow name left, white role right) */}
      <div className="hidden sm:flex flex-col items-start gap-2.5 pt-1 shrink-0 select-none">
        <div className="w-11 h-[3px] bg-[#efd915]" />
        <div className="flex items-start gap-1">
          <span
            className="font-display font-black uppercase text-[24px] tracking-wider text-[#efd915] leading-none"
            style={{ writingMode: "vertical-rl" }}
          >
            {trainer.name}
          </span>
          <span
            className="font-display font-black uppercase text-[14px] tracking-wider text-white leading-none pt-1"
            style={{ writingMode: "vertical-rl" }}
          >
            {trainer.role}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function ExpertTrainers() {
  return (
    <section
      id="expert-trainers"
      className="relative w-full bg-black py-16 md:py-20 overflow-hidden"
    >
      {/* Subtle Full-Bleed Background */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src={TRAINERS_BG.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/40 to-black" />
      </div>

      <div className="relative z-10 max-w-[1120px] mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 100, damping: 30 }}
          className="text-center max-w-[504px] mx-auto mb-16"
        >
          <h2 className="font-display font-black uppercase text-[32px] md:text-[48px] leading-[120%] text-[#efd915]">
            EXPERT TRAINERS
          </h2>
          <p className="mt-4 font-body text-[16px] md:text-[18px] leading-[160%] text-[#dcdcdc]">
            Achieve your fitness goals with our experienced and passionate
            trainers at strongX.
          </p>
        </motion.div>

        {/* Staggered 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {TRAINERS.map((trainer, idx) => (
            <TrainerCard
              key={trainer.id}
              trainer={trainer}
              staggered={idx % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
