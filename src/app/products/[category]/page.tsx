import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ShieldCheck,
  ChevronRight,
  ArrowRight,
  HardHat,
  HelpCircle,
  FileText,
  Plus,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { CATEGORIES, PRODUCTS } from "@/data/categories";
import FeaturedProductCard from "@/components/products/FeaturedProductCard";

interface CategoryPageProps {
  params: {
    category: string;
  };
}

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    category: cat.slug,
  }));
}

export function generateMetadata({ params }: CategoryPageProps): Metadata {
  const category = CATEGORIES.find((c) => c.slug === params.category);
  if (!category) {
    return { title: "Category Not Found" };
  }

  return {
    title: `${category.name} Manufacturers & Suppliers India | MoRTH Certified`,
    description: category.shortDesc,
    alternates: {
      canonical: `${SITE_CONFIG.url}/products/${category.slug}`,
    },
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = CATEGORIES.find((c) => c.slug === params.category);
  if (!category) {
    notFound();
  }

  const categoryProducts = PRODUCTS.filter((p) => p.categorySlug === category.slug);

  // FAQ Schema for AEO
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: category.aeoFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="bg-slate-50 min-h-screen">
        {/* Category Header */}
        <div className="bg-navy-950 text-white py-14 lg:py-18 border-b-4 border-yellow-brand">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            {/* Breadcrumb */}
            <div className="flex items-center space-x-2 text-xs font-bold text-yellow-brand uppercase tracking-wider">
              <Link href="/" className="hover:underline">Home</Link>
              <span>/</span>
              <Link href="/products" className="hover:underline">Products</Link>
              <span>/</span>
              <span className="text-slate-300">{category.name}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight">
              {category.name}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
              {category.fullDesc}
            </p>

            {/* Applicable Standards Badges */}
            <div className="pt-2 flex flex-wrap gap-2">
              {category.standards.map((std, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full bg-navy-800 text-yellow-brand text-xs font-bold border border-navy-700 flex items-center"
                >
                  <ShieldCheck className="w-3.5 h-3.5 mr-1" />
                  {std}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
          {/* Subcategories Hub */}
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="text-xl font-black text-navy-900 font-heading">
                {category.name} Subcategories
              </h2>
              <p className="text-xs text-industrial-muted mt-1">
                Select a specialized configuration to inspect exact technical drawings and standards.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.subcategories.map((sub) => (
                <Link
                  key={sub.id}
                  href={`/products/${category.slug}/${sub.slug}`}
                  className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-yellow-brand transition-all flex flex-col justify-between group space-y-4"
                >
                  <div className="space-y-2">
                    <div className="w-10 h-10 rounded-lg bg-navy-900 text-yellow-brand flex items-center justify-center">
                      <HardHat className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-navy-900 group-hover:text-safetyOrange-brand transition-colors">
                      {sub.name}
                    </h3>
                    <p className="text-xs text-industrial-muted leading-relaxed">
                      {sub.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-navy-900 group-hover:text-safetyOrange-brand">
                    <span>View Specifications</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Products in this Category */}
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h2 className="text-xl font-black text-navy-900 font-heading">
                  Products in {category.name}
                </h2>
                <p className="text-xs text-industrial-muted mt-1">
                  Engineered product families with complete NABL test certifications and tender compliance.
                </p>
              </div>
              <span className="text-xs font-bold text-slate-500">
                {categoryProducts.length} Product Models Available
              </span>
            </div>

            {categoryProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categoryProducts.map((product) => (
                  <FeaturedProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="p-8 rounded-xl bg-white border border-slate-200 text-center space-y-2">
                <p className="text-sm font-bold text-navy-900">
                  Custom Engineering Available for {category.name}
                </p>
                <p className="text-xs text-industrial-muted max-w-md mx-auto">
                  We manufacture custom dimensional profiles to client technical tender specifications. Contact our engineering sales desk for details.
                </p>
                <div className="pt-2">
                  <Link
                    href="/request-quote"
                    className="inline-flex items-center px-4 py-2 rounded bg-yellow-brand text-navy-950 text-xs font-bold"
                  >
                    Request Custom Technical Quote
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 13. AEO — ANSWER ENGINE OPTIMIZATION ACCORDIONS */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-black uppercase text-safetyOrange-brand tracking-wider">
                Engineering Knowledge Base
              </span>
              <h2 className="text-2xl font-black text-navy-900 font-heading">
                Technical Guidance &amp; Procurement Insights
              </h2>
            </div>

            <div className="space-y-4 pt-2">
              {category.aeoFaqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-slate-50 border border-slate-200/90 space-y-2"
                >
                  <h3 className="text-sm font-bold text-navy-900 flex items-start">
                    <HelpCircle className="w-4 h-4 text-yellow-brand mr-2 shrink-0 mt-0.5" />
                    <span>{faq.question}</span>
                  </h3>
                  <p className="text-xs text-industrial-muted pl-6 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
