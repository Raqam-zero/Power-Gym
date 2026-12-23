import React from "react";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SUPPORT_DOCS } from "@/data/strongx";

export function generateStaticParams() {
  return Object.keys(SUPPORT_DOCS).map((slug) => ({ slug }));
}

export default async function SupportPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doc = SUPPORT_DOCS[slug];
  if (!doc) notFound();

  return (
    <div className="min-h-screen bg-black text-[#efefef]">
      <Header />
      <main className="py-16 px-6 md:px-10 max-w-[860px] mx-auto">
        <h1 className="font-display font-black uppercase text-[32px] md:text-[48px] text-[#efd915]">
          {doc.title}
        </h1>
        <p className="mt-2 font-body text-[14px] text-[#989898]">
          {doc.effectiveDate}
        </p>

        <p className="mt-8 font-body text-[16px] leading-[180%] text-[#dcdcdc]">
          {doc.intro}
        </p>

        <div className="mt-10 space-y-8">
          {doc.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="font-display font-black uppercase text-[20px] text-white">
                {sec.heading}
              </h2>
              <ul className="list-disc pl-5 space-y-2 font-body text-[15px] leading-[175%] text-[#bdbdbd]">
                {sec.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
