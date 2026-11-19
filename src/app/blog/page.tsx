import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Clock, ArrowRight, BookOpen, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { BLOG_POSTS } from "@/data/blog";

export const metadata: Metadata = {
  title: "Technical Engineering Resources & Highway Standards | Indkare",
  description:
    "Expert technical articles, MoRTH Section 811 crash barrier analysis, IRC:SP:84 guidelines, and railway level crossing safety engineering insights.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/blog`,
  },
};

export default function BlogIndexPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-navy-950 text-white py-14 lg:py-20 border-b-4 border-yellow-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-yellow-brand uppercase tracking-wider">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-slate-300">Technical Resources</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight">
            Technical Resources &amp; Specifications
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Engineering documentation, IRC codes analysis, MoRTH clause reviews, and tender compliance guides authored for civil highway engineers and EPC contractors.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="relative h-60 w-full bg-navy-950">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded bg-navy-900/90 text-yellow-brand text-xs font-bold border border-navy-700">
                    {post.category}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center text-xs text-slate-400 space-x-3">
                    <span className="flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1" />
                      {post.readTime}
                    </span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h2 className="text-xl font-black text-navy-900 hover:text-safetyOrange-brand transition-colors font-heading leading-snug">
                      {post.title}
                    </h2>
                  </Link>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center text-xs font-bold text-navy-900 hover:text-safetyOrange-brand"
                >
                  <span>Read Full Technical Guide</span>
                  <ArrowRight className="ml-1.5 w-4 h-4 text-yellow-brand" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
