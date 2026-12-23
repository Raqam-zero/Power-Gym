"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, X } from "lucide-react";
import { BLOG_POSTS, BlogPostItem } from "@/data/strongx";

function BlogCard({
  post,
  large = false,
  onSelect,
}: {
  post: BlogPostItem;
  large?: boolean;
  onSelect: (post: BlogPostItem) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(post)}
      className={`group relative block w-full text-left overflow-hidden rounded-xl bg-[#121212] cursor-pointer ${
        large ? "h-[420px] lg:h-[625px]" : "h-[296px]"
      }`}
    >
      <Image
        src={post.coverImage.src}
        alt={post.coverImage.alt}
        width={post.coverImage.width}
        height={post.coverImage.height}
        loading="eager"
        sizes={
          large
            ? "(max-width: 1024px) 100vw, 852px"
            : "(max-width: 1024px) 100vw, 476px"
        }
        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10"
        aria-hidden="true"
      />

      <div className="absolute inset-x-0 bottom-0 p-6 md:p-7 flex flex-col items-start gap-3">
        <span
          className="px-3 py-1 rounded text-[12px] font-bold font-body text-white"
          style={{ backgroundColor: post.categoryColor }}
        >
          {post.category}
        </span>

        <h3
          className={`font-display font-black uppercase leading-[135%] text-white group-hover:text-[#efd915] transition-colors ${
            large ? "text-[20px] md:text-[26px]" : "text-[16px] md:text-[18px]"
          }`}
        >
          {post.title}
        </h3>

        <div className="flex items-center gap-3 text-[13px] font-body text-[#dcdcdc]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#bdbdbd]" />
            <span>{post.date}</span>
          </span>
          <span className="text-white/30">|</span>
          <span className="inline-flex items-center gap-2">
            <Image
              src={post.authorAvatar.src}
              alt={post.authorAvatar.alt}
              width={post.authorAvatar.width}
              height={post.authorAvatar.height}
              loading="eager"
              className="w-5 h-5 rounded-full object-cover"
            />
            <span>{post.author}</span>
          </span>
        </div>
      </div>
    </button>
  );
}

export default function LatestBlogs() {
  const [featured, second, third] = BLOG_POSTS;
  const [activePost, setActivePost] = useState<BlogPostItem | null>(null);

  return (
    <section id="blog" className="w-full bg-black py-20 px-5 md:px-10">
      <div className="max-w-[1360px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ type: "spring", stiffness: 100, damping: 30 }}
          className="text-center font-display font-black uppercase text-[32px] md:text-[42px] leading-[120%] text-[#efd915] mb-12"
        >
          OUR LATEST BLOGS
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 100, damping: 30 }}
            className="lg:col-span-7 xl:col-span-8"
          >
            <BlogCard post={featured} large onSelect={setActivePost} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 30,
              delay: 0.1,
            }}
            className="lg:col-span-5 xl:col-span-4 flex flex-col gap-8"
          >
            <BlogCard post={second} onSelect={setActivePost} />
            <BlogCard post={third} onSelect={setActivePost} />
          </motion.div>
        </div>
      </div>

      {/* In-Page Blog Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePost(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[760px] max-h-[85vh] overflow-y-auto rounded-2xl bg-[#121212] border border-white/15 p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className="sticky top-0 ml-auto w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <span
                className="inline-block px-3 py-1 rounded text-[12px] font-bold font-body text-white"
                style={{ backgroundColor: activePost.categoryColor }}
              >
                {activePost.category}
              </span>
              <h3 className="mt-4 font-display font-black uppercase text-[22px] sm:text-[28px] leading-[130%] text-[#efd915]">
                {activePost.title}
              </h3>
              <p className="mt-3 font-body text-[14px] text-[#bdbdbd]">
                {activePost.date} · By {activePost.author}
              </p>

              <div className="mt-6 space-y-5 font-body text-[15px] leading-[175%] text-[#dcdcdc]">
                <p>{activePost.excerpt}</p>
                {activePost.sections.map((sec, i) => (
                  <div key={i} className="space-y-2.5">
                    {sec.heading && (
                      <h4 className="font-display font-bold uppercase text-[17px] text-white">
                        {sec.heading}
                      </h4>
                    )}
                    {sec.paragraphs.map((p, j) => (
                      <p key={j}>{p}</p>
                    ))}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
