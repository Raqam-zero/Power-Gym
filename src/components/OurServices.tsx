"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { SERVICES } from "@/data/strongx";

export default function OurServices() {
  return (
    <section
      id="our-services"
      className="w-full bg-black pt-12 pb-16 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 100, damping: 30 }}
          className="px-6 text-center max-w-[600px] mx-auto mb-12"
        >
          <h2 className="font-display font-black uppercase text-[32px] md:text-[48px] leading-[120%] text-[#efd915]">
            OUR SERVICES
          </h2>
          <p className="mt-4 font-body text-[16px] md:text-[18px] leading-[160%] text-[#dcdcdc]">
            StrongX offers 5 popular services to help you make comfortable
            choices that suit your needs.
          </p>
        </motion.div>

        {/* 5 Flush Edge-to-Edge Vertical Portrait Cards with Staggered Reveal */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-0 px-5 lg:px-0">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 104 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 30,
                delay: idx * 0.1,
              }}
            >
              <Link
                href={service.href}
                className="group relative block w-full h-[320px] sm:h-[380px] lg:h-[627px] overflow-hidden bg-[#121212]"
              >
                <Image
                  src={service.image.src}
                  alt={service.image.alt}
                  width={service.image.width}
                  height={service.image.height}
                  loading="eager"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="w-full h-full object-cover object-center brightness-75 group-hover:brightness-95 group-hover:scale-105 transition-all duration-500 ease-out"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/30 group-hover:via-black/10 transition-colors duration-300"
                  aria-hidden="true"
                />
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <span className="font-display font-black uppercase text-[24px] md:text-[28px] tracking-wide text-[#efefef] group-hover:text-[#efd915] group-hover:scale-110 transition-all duration-300">
                    {service.title}
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
