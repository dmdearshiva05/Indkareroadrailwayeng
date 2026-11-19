import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ShieldCheck,
  ChevronRight,
  Layers,
  ArrowRight,
  CheckCircle2,
  HardHat,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { CATEGORIES, PRODUCTS } from "@/data/categories";

export const metadata: Metadata = {
  title: "Road & Railway Safety Products Catalogue | Certified Manufacturer India",
  description:
    "Explore Indkare's full B2B catalogue of MoRTH and IRC compliant highway safety equipment, crash barriers, solar road studs, high mast lights, and railway signaling products.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/products`,
  },
};

export default function ProductsHubPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Page Header Banner */}
      <div className="bg-navy-950 text-white py-14 lg:py-20 border-b-4 border-yellow-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-yellow-brand uppercase tracking-wider">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-slate-300">Product Catalogue</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight">
            Road &amp; Railway Safety Products Catalogue
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Engineered in strict accordance with MoRTH, IRC, and RDSO engineering standards. Explore technical specifications, dimensional drawings, and submit consolidated quotations for government and EPC tenders.
          </p>

          <div className="pt-2 flex flex-wrap gap-3 text-xs text-slate-400">
            <span className="inline-flex items-center">
              <CheckCircle2 className="w-3.5 h-3.5 text-yellow-brand mr-1" />
              8 Core Infrastructure Categories
            </span>
            <span className="inline-flex items-center">
              <CheckCircle2 className="w-3.5 h-3.5 text-yellow-brand mr-1" />
              100% Technical Compliance Sheets
            </span>
            <span className="inline-flex items-center">
              <CheckCircle2 className="w-3.5 h-3.5 text-yellow-brand mr-1" />
              All-India Site Delivery
            </span>
          </div>
        </div>
      </div>

      {/* Categories Detailed Listing */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {CATEGORIES.map((cat, idx) => {
          const categoryProducts = PRODUCTS.filter((p) => p.categorySlug === cat.slug);

          return (
            <div
              key={cat.id}
              id={cat.slug}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              {/* Category Header Bar */}
              <div className="p-6 sm:p-8 bg-gradient-to-r from-navy-900 to-navy-850 text-white flex flex-col md:flex-row md:items-center justify-between gap-6 border-b-2 border-yellow-brand">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center space-x-2">
                    <span className="w-6 h-6 rounded bg-yellow-brand text-navy-950 text-xs font-black flex items-center justify-center">
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-bold text-yellow-brand uppercase tracking-wider">
                      Master Category
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black font-heading">
                    {cat.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {cat.fullDesc}
                  </p>
                </div>

                <div className="shrink-0">
                  <Link
                    href={`/products/${cat.slug}`}
                    className="inline-flex items-center px-5 py-2.5 rounded-lg bg-yellow-brand hover:bg-yellow-hover text-navy-950 font-bold text-xs tracking-wide transition-colors"
                  >
                    <span>View Category Hub</span>
                    <ArrowRight className="ml-1.5 w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Subcategories & Products Grid */}
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="text-xs font-black uppercase text-industrial-muted tracking-wider mb-3">
                    Specialized Subcategories
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {cat.subcategories.map((sub) => (
                      <Link
                        key={sub.id}
                        href={`/products/${cat.slug}/${sub.slug}`}
                        className="p-4 rounded-xl bg-slate-50 hover:bg-yellow-subtle border border-slate-200 hover:border-yellow-brand transition-all flex items-start space-x-3 group"
                      >
                        <div className="w-8 h-8 rounded bg-navy-900 text-yellow-brand flex items-center justify-center shrink-0 mt-0.5">
                          <HardHat className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-navy-900 group-hover:text-safetyOrange-brand transition-colors">
                            {sub.name}
                          </h4>
                          <p className="text-xs text-industrial-muted line-clamp-2 mt-0.5">
                            {sub.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Available Featured Products in this Category */}
                {categoryProducts.length > 0 && (
                  <div className="pt-4 border-t border-slate-100">
                    <h3 className="text-xs font-black uppercase text-industrial-muted tracking-wider mb-3">
                      Featured Products in this Family
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {categoryProducts.map((prod) => (
                        <div
                          key={prod.id}
                          className="p-4 rounded-xl border border-slate-200 bg-white hover:shadow-md transition-shadow flex flex-col justify-between space-y-3"
                        >
                          <div>
                            <Link
                              href={`/products/${prod.categorySlug}/${prod.subcategorySlug}/${prod.slug}`}
                              className="text-sm font-bold text-navy-900 hover:text-safetyOrange-brand transition-colors block"
                            >
                              {prod.name}
                            </Link>
                            <p className="text-xs text-industrial-muted line-clamp-2 mt-1">
                              {prod.shortDesc}
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                            <span className="text-[11px] font-bold text-safetyOrange-brand">
                              Rates on Request
                            </span>
                            <Link
                              href={`/products/${prod.categorySlug}/${prod.subcategorySlug}/${prod.slug}`}
                              className="text-xs font-bold text-navy-900 hover:underline flex items-center"
                            >
                              Specs &rarr;
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
