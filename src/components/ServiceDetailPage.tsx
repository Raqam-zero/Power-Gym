import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServicePageContent, SERVICES } from "@/data/strongx";
import { CheckCircleIcon } from "./Icons";
import Header from "./Header";
import DoubleTicker from "./DoubleTicker";
import FaqSection from "./FaqSection";
import SignupSection from "./SignupSection";
import Footer from "./Footer";

export default function ServiceDetailPage({
  content,
}: {
  content: ServicePageContent;
}) {
  const otherServices = SERVICES.filter((s) => s.id !== content.slug);

  return (
    <div className="min-h-screen bg-black text-[#efefef]">
      <Header />
      <main>
        {/* Hero Banner */}
        <section className="relative w-full h-[360px] md:h-[460px] overflow-hidden flex items-center justify-center">
          <Image
            src={content.heroImage.src}
            alt={content.heroImage.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black" />
          <h1 className="relative z-10 font-display font-black uppercase text-[42px] md:text-[72px] text-white tracking-wide">
            {content.title}
          </h1>
        </section>

        {/* What Is X */}
        <section className="py-16 px-6 text-center max-w-[760px] mx-auto">
          <h2 className="font-display font-black uppercase text-[28px] md:text-[40px] text-[#efd915]">
            {content.introTitle}
          </h2>
          <p className="mt-5 font-body text-[17px] md:text-[19px] leading-[170%] text-[#dcdcdc]">
            {content.introText}
          </p>
        </section>

        <DoubleTicker />

        {/* Benefits & Other Services */}
        <section className="py-16 px-6 md:px-10 max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display font-black uppercase text-[26px] md:text-[36px] leading-[125%] text-white">
                {content.whyTitle}
              </h2>
              <ul className="space-y-4">
                {content.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3.5">
                    <CheckCircleIcon className="w-6 h-6 mt-0.5 shrink-0" />
                    <span className="font-body text-[16px] leading-[165%] text-[#dcdcdc]">
                      {b}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#121212] border border-white/10 p-6 md:p-8 space-y-4">
              <h3 className="font-display font-black uppercase text-[18px] text-[#efd915]">
                EXPLORE OTHER SERVICES
              </h3>
              <div className="space-y-3">
                {otherServices.map((s) => (
                  <Link
                    key={s.id}
                    href={s.href}
                    className="group flex items-center justify-between px-4 py-3 rounded-lg bg-[#1a1a1a] hover:bg-[#363105]/60 border border-white/5 hover:border-[#efd915]/50 transition-colors"
                  >
                    <span className="font-display font-bold text-[15px] text-white group-hover:text-[#efd915]">
                      {s.title}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#bdbdbd] group-hover:text-[#efd915] group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Classes / Areas Grid */}
        <section className="py-16 px-6 md:px-10 max-w-[1280px] mx-auto">
          <div className="text-center max-w-[700px] mx-auto mb-12">
            <h2 className="font-display font-black uppercase text-[28px] md:text-[40px] text-[#efd915]">
              {content.showcaseTitle}
            </h2>
            <p className="mt-4 font-body text-[16px] md:text-[18px] leading-[160%] text-[#dcdcdc]">
              {content.showcaseSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.classes.map((item) => (
              <div
                key={item.title}
                className="rounded-xl overflow-hidden bg-[#121212] border border-white/10 flex flex-col"
              >
                <div className="relative h-[220px] w-full overflow-hidden">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display font-black uppercase text-[18px] text-[#efd915]">
                    {item.title}
                  </h3>
                  <p className="mt-3 font-body text-[14px] leading-[170%] text-[#bdbdbd]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Highlights Strip */}
        <section className="py-14 px-6 md:px-10 bg-[#121212] border-y border-white/10">
          <div className="max-w-[1160px] mx-auto text-center">
            <h2 className="font-display font-black uppercase text-[24px] md:text-[32px] text-white mb-8">
              {content.highlightsTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {content.highlights.map((h) => (
                <div
                  key={h}
                  className="p-6 rounded-xl bg-black/60 border border-white/10 flex items-start gap-3"
                >
                  <CheckCircleIcon className="w-5 h-5 mt-0.5 shrink-0" />
                  <p className="font-body text-[15px] leading-[160%] text-[#dcdcdc]">
                    {h}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FaqSection />
        <SignupSection />
      </main>
      <Footer />
    </div>
  );
}
