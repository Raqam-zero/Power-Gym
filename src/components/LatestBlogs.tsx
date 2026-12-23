"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { BLOG_POSTS, BlogPostItem } from "@/data/strongx";

function BlogCard({
  post,
  large = false,
}: {
  post: BlogPostItem;
  large?: boolean;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group relative block w-full overflow-hidden rounded-xl bg-[#121212] ${
        large ? "h-[420px] lg:h-[625px]" : "h-[296px]"
      }`}
    >
      <Image
        src={post.coverImage.src}
        alt={post.coverImage.alt}
        width={post.coverImage.width}
        height={post.coverImage.height}
        loading="eager"
        sizes={large ? "(max-width: 1024px) 100vw, 852px" : "(max-width: 1024px) 100vw, 476px"}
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
    </Link>
  );
}

export default function LatestBlogs() {
  const [featured, second, third] = BLOG_POSTS;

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
            <BlogCard post={featured} large />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 100, damping: 30, delay: 0.1 }}
            className="lg:col-span-5 xl:col-span-4 flex flex-col gap-8"
          >
            <BlogCard post={second} />
            <BlogCard post={third} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
