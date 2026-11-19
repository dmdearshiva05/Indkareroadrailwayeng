import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Clock, ArrowRight, ShieldCheck, FileText, ChevronLeft } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { BLOG_POSTS } from "@/data/blog";

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: `${post.title} | Indkare Engineering Resources`,
    description: post.excerpt,
    alternates: {
      canonical: `${SITE_CONFIG.url}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

export default function BlogPostDetail({ params }: BlogPostPageProps) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) {
    notFound();
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-navy-950 text-white py-14 lg:py-20 border-b-4 border-yellow-brand">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-yellow-brand uppercase tracking-wider">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:underline">Resources</Link>
            <span>/</span>
            <span className="text-slate-300 truncate max-w-[200px] sm:max-w-none">
              {post.category}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black font-heading tracking-tight leading-snug">
            {post.title}
          </h1>

          <div className="flex items-center space-x-4 text-xs text-slate-400 pt-1">
            <span className="px-2.5 py-1 rounded bg-navy-850 text-yellow-brand font-bold border border-navy-700">
              {post.category}
            </span>
            <span className="flex items-center">
              <Clock className="w-3.5 h-3.5 mr-1" />
              {post.readTime}
            </span>
            <span>•</span>
            <span>{post.date}</span>
          </div>
        </div>
      </div>

      {/* Main Article Body */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-sm space-y-8 text-slate-800 leading-relaxed text-sm sm:text-base">
          <div className="relative h-72 sm:h-96 w-full rounded-xl overflow-hidden bg-navy-950">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              className="object-cover"
            />
          </div>

          <div className="prose max-w-none space-y-6">
            <p className="text-base sm:text-lg font-medium text-slate-700 leading-relaxed">
              {post.excerpt}
            </p>

            <h2 className="text-2xl font-black text-navy-900 font-heading pt-4 border-t border-slate-100">
              1. Statutory Context &amp; Regulatory Mandate
            </h2>
            <p>
              In contemporary highway engineering across India, safety equipment is governed primarily by the Ministry of Road Transport &amp; Highways (MoRTH) Section 800 (Traffic Signs and Markings) and Section 811 (Metal Beam Crash Barrier), supported by Indian Roads Congress standard manuals such as IRC:SP:84 and IRC:SP:99.
            </p>

            <h2 className="text-2xl font-black text-navy-900 font-heading pt-4 border-t border-slate-100">
              2. Material Grade &amp; Cold-Roll Forming Rigidity
            </h2>
            <p>
              Under MoRTH specifications, the beam profile must be cold-roll formed from structural steel conforming to IS 2062 Grade E250 or IS 5986 Grade Fe410 / Fe360. Cold-forming imparts increased yield resistance through work hardening, ensuring the barrier attenuates dynamic impact energy without brittle rupture.
            </p>

            <div className="p-6 rounded-xl bg-slate-50 border-l-4 border-yellow-brand space-y-2">
              <h4 className="text-sm font-black text-navy-900">
                Key Inspection Takeaway for Contractors:
              </h4>
              <p className="text-xs text-slate-600">
                Always ensure the raw material test certificate (MTC) reflects certified chemical composition (Carbon &le; 0.22%, Sulphur &le; 0.045%, Phosphorus &le; 0.045%) to prevent stress micro-fissuring during installation bending.
              </p>
            </div>

            <h2 className="text-2xl font-black text-navy-900 font-heading pt-4 border-t border-slate-100">
              3. Zinc Coating Density &amp; Corrosion Prevention
            </h2>
            <p>
              Galvanizing must adhere to IS 4759 / AASHTO M180, guaranteeing a minimum zinc coating mass of 550 g/m² on both faces (approx 78–85 microns average thickness). This critical coating protects steel substrate from tropical humidity, coastal salt mist, and monsoon water accumulation.
            </p>

            <h2 className="text-2xl font-black text-navy-900 font-heading pt-4 border-t border-slate-100">
              4. Installation Verification &amp; Post Embedment
            </h2>
            <p>
              Proper structural containment is completely contingent on proper post anchoring. Vertical C-channel or tubular posts must achieve a minimum embedment depth of 1,100mm into the compacted earthen shoulder to prevent premature overturning when loaded laterally.
            </p>
          </div>

          {/* Article Footer & Action */}
          <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/blog"
              className="text-xs font-bold text-navy-900 hover:text-safetyOrange-brand flex items-center"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              <span>Back to All Resources</span>
            </Link>

            <Link
              href="/request-quote"
              className="inline-flex items-center px-6 py-3 rounded-lg bg-yellow-brand hover:bg-yellow-hover text-navy-950 font-bold text-xs tracking-wide shadow-md transition-colors"
            >
              <span>Request Project Compliance Quotation</span>
              <ArrowRight className="ml-1.5 w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
