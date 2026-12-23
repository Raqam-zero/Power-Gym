import React from "react";
import Image from "next/image";
import Header from "@/components/Header";
import DoubleTicker from "@/components/DoubleTicker";
import ExpertTrainers from "@/components/ExpertTrainers";
import Testimonials from "@/components/Testimonials";
import AllBranches from "@/components/AllBranches";
import Footer from "@/components/Footer";
import { CheckCircleIcon } from "@/components/Icons";
import { STATS } from "@/data/strongx";

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-black text-[#efefef]">
      <Header />
      <main>
        <section className="relative w-full h-[360px] md:h-[440px] overflow-hidden flex items-center justify-center">
          <Image
            src="/images/xi1UY2Vgw6DC8jegvqw9EfQio.png"
            alt="About StrongX Fitness"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black" />
          <h1 className="relative z-10 font-display font-black uppercase text-[40px] md:text-[68px] text-white">
            ABOUT US
          </h1>
        </section>

        <section className="py-16 px-6 max-w-[1080px] mx-auto text-center">
          <h2 className="font-display font-black uppercase text-[28px] md:text-[42px] text-[#efd915]">
            LET’S US TRANSFORM YOUR FITNESS JOURNEY
          </h2>
          <p className="mt-4 max-w-[640px] mx-auto font-body text-[16px] md:text-[18px] leading-[165%] text-[#dcdcdc]">
            We are a leading fitness system in the United State, with 10 years
            of experience in the fitness industry and trusted by over 100.000
            customers.
          </p>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-display font-black text-[38px] md:text-[48px] text-[#efd915]">
                  {s.value}
                </p>
                <p className="mt-1 font-body text-[15px] text-[#dcdcdc]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <DoubleTicker />

        <section className="py-20 px-6 md:px-10 max-w-[1160px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-display font-black uppercase text-[30px] md:text-[42px] text-[#efd915]">
                OUR MISSION
              </h2>
              <p className="font-body text-[17px] leading-[165%] text-white font-bold">
                We believe that fitness is the foundation for a healthy and
                happy life.
              </p>
              <p className="font-body text-[15px] leading-[170%] text-[#bdbdbd]">
                Our mission is to help people of all fitness levels achieve
                their goals through personalized training programs, expert
                guidance, and a supportive community.
              </p>
              <ul className="space-y-3 pt-2">
                {[
                  "Empowering a life of physical and mental well-being",
                  "Personalized training programs with expert guidance",
                  "Thriving communities foster individual empowerment",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircleIcon className="w-5 h-5 mt-0.5 shrink-0" />
                    <span className="font-body text-[15px] text-[#dcdcdc]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 relative h-[320px] md:h-[400px] rounded-2xl overflow-hidden border border-white/10">
              <Image
                src="/images/jkmyDBHwY4QKHAcbt9zzaXIFQA.png"
                alt="StrongX Mission Facility"
                width={2000}
                height={1333}
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 560px"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        <ExpertTrainers />
        <AllBranches />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
