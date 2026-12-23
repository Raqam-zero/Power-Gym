import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar } from "lucide-react";
import Header from "@/components/Header";
import LatestBlogs from "@/components/LatestBlogs";
import Footer from "@/components/Footer";
import { ADDITIONAL_BLOG_TITLES } from "@/data/strongx";

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen bg-black text-[#efefef]">
      <Header />
      <main>
        <section className="relative w-full h-[320px] md:h-[400px] overflow-hidden flex items-center justify-center">
          <Image
            src="/images/ghfyMwj84RI86feLdodTbUvJ6tw.jpg"
            alt="StrongX Fitness Blog"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black" />
          <h1 className="relative z-10 font-display font-black uppercase text-[42px] md:text-[68px] text-white">
            BLOG
          </h1>
        </section>

        <LatestBlogs />

        <section className="pb-20 px-5 md:px-10 max-w-[1360px] mx-auto">
          <h2 className="font-display font-black uppercase text-[28px] md:text-[36px] text-white mb-8">
            ALL BLOGS
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ADDITIONAL_BLOG_TITLES.map((item) => (
              <Link
                key={item.title}
                href={`/blog/${item.slug}`}
                className="group rounded-xl overflow-hidden bg-[#121212] border border-white/10 hover:border-[#efd915]/50 transition-colors flex flex-col"
              >
                <div className="relative h-[220px] w-full overflow-hidden">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={item.image.width}
                    height={item.image.height}
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <span
                      className="inline-block px-3 py-1 rounded text-[12px] font-bold font-body text-white mb-3"
                      style={{ backgroundColor: item.categoryColor }}
                    >
                      {item.category}
                    </span>
                    <h3 className="font-display font-black uppercase text-[17px] leading-[140%] text-white group-hover:text-[#efd915] transition-colors">
                      {item.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2 text-[13px] font-body text-[#989898]">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.date}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
