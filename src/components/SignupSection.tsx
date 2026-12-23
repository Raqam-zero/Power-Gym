"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { BRANCHES, SIGNUP_BG } from "@/data/strongx";
import { StrongXLogo } from "./Icons";

const SERVICE_LIST = ["Gym", "Yoga", "Kickfit", "Group-X", "Swimming"];

export default function SignupSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Gym");
  const [branch, setBranch] = useState("New York");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="sign-up"
      className="relative w-full py-20 px-5 md:px-10 overflow-hidden bg-black"
    >
      {/* Full-bleed Gym Floor Background */}
      <Image
        src={SIGNUP_BG.src}
        alt={SIGNUP_BG.alt}
        fill
        sizes="100vw"
        className="object-cover object-center opacity-55"
      />
      <div className="absolute inset-0 bg-black/55" aria-hidden="true" />

      <div className="relative z-10 max-w-[1000px] mx-auto rounded-2xl bg-[#121212]/90 backdrop-blur-md border border-white/10 p-8 sm:p-10 md:p-14 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h2 className="font-display font-black uppercase text-[30px] sm:text-[36px] leading-[120%] text-white">
                FREE 7-DAY TRIAL
                <span className="block text-[#efd915]">SIGNUP</span>
              </h2>
              <p className="mt-4 font-body text-[15px] md:text-[16px] leading-[165%] text-[#dcdcdc]">
                Sign up for free 7-day trial with us and experience all of our
                services for free at StrongX.
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-white/20">
              <StrongXLogo />
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full min-h-[340px] flex flex-col items-center justify-center text-center rounded-xl bg-black/45 border border-[#efd915]/40 p-8"
              >
                <CheckCircle2 className="w-14 h-14 text-[#efd915] mb-4" />
                <h3 className="font-display font-black uppercase text-[24px] text-white">
                  Thank you for submit!
                </h3>
                <p className="mt-2 font-body text-[16px] text-[#dcdcdc]">
                  We&apos;ll reach out soon regarding your 7-day {service} trial
                  at StrongX {branch}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setPhone("");
                    setEmail("");
                  }}
                  className="mt-6 px-5 py-2.5 rounded-lg bg-[#efd915] hover:bg-[#dec912] text-[#121212] font-body font-bold text-[14px] cursor-pointer transition-colors"
                >
                  Submit another request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-body">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="trial-name"
                      className="block text-[13px] font-medium text-[#dcdcdc] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="trial-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="William Henry"
                      className="w-full px-4 py-3 rounded-lg bg-[#1e1e1e] border border-white/10 focus:border-[#efd915] focus:outline-none text-white placeholder:text-[#7c7c7c] text-[14px]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="trial-phone"
                      className="block text-[13px] font-medium text-[#dcdcdc] mb-1.5"
                    >
                      Phone number
                    </label>
                    <input
                      id="trial-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 234 567 890"
                      className="w-full px-4 py-3 rounded-lg bg-[#1e1e1e] border border-white/10 focus:border-[#efd915] focus:outline-none text-white placeholder:text-[#7c7c7c] text-[14px]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="trial-email"
                    className="block text-[13px] font-medium text-[#dcdcdc] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="trial-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="william@gmail.com"
                    className="w-full px-4 py-3 rounded-lg bg-[#1e1e1e] border border-white/10 focus:border-[#efd915] focus:outline-none text-white placeholder:text-[#7c7c7c] text-[14px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="trial-service"
                    className="block text-[13px] font-medium text-[#dcdcdc] mb-1.5"
                  >
                    Sevices
                  </label>
                  <select
                    id="trial-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-[#1e1e1e] border border-white/10 focus:border-[#efd915] focus:outline-none text-white text-[14px]"
                  >
                    {SERVICE_LIST.map((svc) => (
                      <option key={svc} value={svc}>
                        {svc}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="trial-branch"
                    className="block text-[13px] font-medium text-[#dcdcdc] mb-1.5"
                  >
                    Branch
                  </label>
                  <select
                    id="trial-branch"
                    value={branch}
                    onChange={(e) => setBranch(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-[#1e1e1e] border border-white/10 focus:border-[#efd915] focus:outline-none text-white text-[14px]"
                  >
                    {BRANCHES.map((b) => {
                      const city = b.name.replace("StrongX ", "");
                      return (
                        <option key={b.id} value={city}>
                          {city}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 py-3.5 rounded-lg bg-[#6e6412] hover:bg-[#efd915] text-[#121212] font-bold text-[15px] transition-colors cursor-pointer"
                >
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
