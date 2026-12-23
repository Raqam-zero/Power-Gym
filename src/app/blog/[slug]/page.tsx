import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BLOG_POSTS } from "@/data/strongx";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  return (
    <div className="min-h-screen bg-black text-[#efefef]">
      <Header />
      <main className="py-12 md:py-16 px-6 md:px-10 max-w-[960px] mx-auto">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-body text-[14px] text-[#efd915] hover:underline mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all blogs</span>
        </Link>

        <span
          className="inline-block px-3 py-1 rounded text-[12px] font-bold font-body text-white mb-4"
          style={{ backgroundColor: post.categoryColor }}
        >
          {post.category}
        </span>

        <h1 className="font-display font-black uppercase text-[28px] md:text-[42px] leading-[125%] text-white">
          {post.title}
        </h1>

        <div className="mt-5 flex items-center gap-4 text-[14px] font-body text-[#bdbdbd]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#efd915]" />
            <span>{post.date}</span>
          </span>
          <span className="text-white/30">|</span>
          <span className="inline-flex items-center gap-2">
            <Image
              src={post.authorAvatar.src}
              alt={post.authorAvatar.alt}
              width={post.authorAvatar.width}
              height={post.authorAvatar.height}
              className="w-6 h-6 rounded-full object-cover"
            />
            <span>{post.author}</span>
          </span>
        </div>

        <div className="mt-8 relative w-full h-[260px] sm:h-[420px] rounded-2xl overflow-hidden bg-[#121212]">
          <Image
            src={post.coverImage.src}
            alt={post.coverImage.alt}
            width={post.coverImage.width}
            height={post.coverImage.height}
            priority
            sizes="(max-width: 960px) 100vw, 960px"
            className="w-full h-full object-cover"
          />
        </div>

        <article className="mt-10 space-y-8 font-body text-[16px] md:text-[17px] leading-[180%] text-[#dcdcdc]">
          {post.sections.map((sec, idx) => (
            <div key={idx} className="space-y-3">
              {sec.heading && (
                <h2 className="font-display font-black uppercase text-[20px] md:text-[24px] text-[#efd915] pt-2">
                  {sec.heading}
                </h2>
              )}
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
            </div>
          ))}
        </article>

        <section className="mt-16 pt-12 border-t border-white/10">
          <h2 className="font-display font-black uppercase text-[24px] text-[#efd915] mb-8">
            RELATED BLOGS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="group rounded-xl overflow-hidden bg-[#121212] border border-white/10 hover:border-[#efd915]/50 transition-colors"
              >
                <div className="relative h-[180px] w-full overflow-hidden">
                  <Image
                    src={r.coverImage.src}
                    alt={r.coverImage.alt}
                    width={r.coverImage.width}
                    height={r.coverImage.height}
                    loading="eager"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display font-black uppercase text-[16px] leading-[140%] text-white group-hover:text-[#efd915] transition-colors">
                    {r.title}
                  </h3>
                  <p className="mt-2 font-body text-[13px] text-[#989898]">
                    {r.date} · {r.author}
                  </p>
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
