import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ShieldCheck, ArrowRight, HardHat } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { CATEGORIES, PRODUCTS } from "@/data/categories";
import FeaturedProductCard from "@/components/products/FeaturedProductCard";

interface SubcategoryPageProps {
  params: {
    category: string;
    subcategory: string;
  };
}

export function generateStaticParams() {
  const paths: { category: string; subcategory: string }[] = [];
  for (const cat of CATEGORIES) {
    for (const sub of cat.subcategories) {
      paths.push({
        category: cat.slug,
        subcategory: sub.slug,
      });
    }
  }
  return paths;
}

export function generateMetadata({ params }: SubcategoryPageProps): Metadata {
  const category = CATEGORIES.find((c) => c.slug === params.category);
  const subcategory = category?.subcategories.find(
    (s) => s.slug === params.subcategory
  );

  if (!category || !subcategory) {
    return { title: "Subcategory Not Found" };
  }

  return {
    title: `${subcategory.name} Suppliers & Manufacturers India | Indkare`,
    description: subcategory.description,
    alternates: {
      canonical: `${SITE_CONFIG.url}/products/${category.slug}/${subcategory.slug}`,
    },
  };
}

export default function SubcategoryPage({ params }: SubcategoryPageProps) {
  const category = CATEGORIES.find((c) => c.slug === params.category);
  const subcategory = category?.subcategories.find(
    (s) => s.slug === params.subcategory
  );

  if (!category || !subcategory) {
    notFound();
  }

  const subcategoryProducts = PRODUCTS.filter(
    (p) =>
      p.categorySlug === category.slug && p.subcategorySlug === subcategory.slug
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Subcategory Header */}
      <div className="bg-navy-950 text-white py-14 border-b-4 border-yellow-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-yellow-brand uppercase tracking-wider">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:underline">Products</Link>
            <span>/</span>
            <Link href={`/products/${category.slug}`} className="hover:underline">
              {category.name}
            </Link>
            <span>/</span>
            <span className="text-slate-300">{subcategory.name}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-black font-heading tracking-tight">
            {subcategory.name}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            {subcategory.description} Engineered for heavy infrastructure contracts across Indian National Expressways and railway zones.
          </p>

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="space-y-6">
          <div className="border-b border-slate-200 pb-3 flex justify-between items-end">
            <div>
              <h2 className="text-xl font-black text-navy-900 font-heading">
                Models in {subcategory.name}
              </h2>
              <p className="text-xs text-industrial-muted mt-0.5">
                Supplied directly to EPC project stores with full MTC and test reports.
              </p>
            </div>
          </div>

          {subcategoryProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {subcategoryProducts.map((product) => (
                <FeaturedProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-xl bg-white border border-slate-200 text-center space-y-3">
              <HardHat className="w-10 h-10 text-yellow-brand mx-auto" />
              <h3 className="text-base font-bold text-navy-900">
                Custom Engineering Available for {subcategory.name}
              </h3>
              <p className="text-xs text-industrial-muted max-w-md mx-auto">
                We manufacture to customized tender dimensions and regional road authority specifications.
              </p>
              <div className="pt-2">
                <Link
                  href="/request-quote"
                  className="inline-flex items-center px-6 py-2.5 rounded-lg bg-yellow-brand text-navy-950 text-xs font-bold"
                >
                  Request Technical BOQ Quote
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
