"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import Header from "@/components/Header";
import AllBranches from "@/components/AllBranches";
import Footer from "@/components/Footer";

export default function ContactUsPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-black text-[#efefef]">
      <Header />
      <main>
        <section className="relative w-full h-[340px] md:h-[420px] overflow-hidden flex items-center justify-center">
          <Image
            src="/images/ghfyMwj84RI86feLdodTbUvJ6tw.jpg"
            alt="Contact StrongX"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black" />
          <h1 className="relative z-10 font-display font-black uppercase text-[40px] md:text-[68px] text-white">
            CONTACT US
          </h1>
        </section>

        <section className="py-16 px-6 md:px-10 max-w-[1160px] mx-auto">
          <div className="text-center max-w-[680px] mx-auto mb-14">
            <h2 className="font-display font-black uppercase text-[26px] md:text-[38px] leading-[125%] text-[#efd915]">
              HAPPY TO HELP! LET US KNOW YOUR QUESTIONS OR FEEDBACK
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6 rounded-2xl bg-[#121212] border border-white/10 p-8">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#363105] border border-[#bfad0d]/35 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#efd915]" />
                </div>
                <div>
                  <p className="font-body text-[13px] text-[#989898]">
                    Phone number
                  </p>
                  <a
                    href="tel:+2590256215"
                    className="font-body font-bold text-[16px] text-white hover:text-[#efd915]"
                  >
                    +259 (0) 256 215
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#363105] border border-[#bfad0d]/35 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#efd915]" />
                </div>
                <div>
                  <p className="font-body text-[13px] text-[#989898]">
                    Email address
                  </p>
                  <a
                    href="mailto:contact@strongx.com"
                    className="font-body font-bold text-[16px] text-white hover:text-[#efd915]"
                  >
                    contact@strongx.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#363105] border border-[#bfad0d]/35 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#efd915]" />
                </div>
                <div>
                  <p className="font-body text-[13px] text-[#989898]">Address</p>
                  <p className="font-body font-bold text-[16px] text-white">
                    123 Main Street, Cityville, Stateville, ZIP Code
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-[#121212] border border-white/10 p-8">
              {sent ? (
                <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#efd915] mb-3" />
                  <h3 className="font-display font-black uppercase text-[22px] text-white">
                    Message Received
                  </h3>
                  <p className="mt-2 font-body text-[15px] text-[#bdbdbd]">
                    Thank you for reaching out. Our support team will get back to
                    you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 font-body">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[13px] text-[#dcdcdc] mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="William Henry"
                      className="w-full px-4 py-3 rounded-lg bg-[#1a1a1a] border border-white/10 focus:border-[#efd915] focus:outline-none text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[13px] text-[#dcdcdc] mb-1.5"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="william@gmail.com"
                      className="w-full px-4 py-3 rounded-lg bg-[#1a1a1a] border border-white/10 focus:border-[#efd915] focus:outline-none text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-msg"
                      className="block text-[13px] text-[#dcdcdc] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we help you?"
                      className="w-full px-4 py-3 rounded-lg bg-[#1a1a1a] border border-white/10 focus:border-[#efd915] focus:outline-none text-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-lg bg-[#efd915] hover:bg-[#dec912] text-[#121212] font-bold text-[15px] transition-colors cursor-pointer"
                  >
                    Send message
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        <AllBranches />
      </main>
      <Footer />
    </div>
  );
}
