import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ShieldCheck,
  CheckCircle2,
  HelpCircle,
  HardHat,
  ArrowRight,
  FileCheck,
  Truck,
  Layers,
  Award,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { CATEGORIES, PRODUCTS, ProductItem } from "@/data/categories";
import ProductGallery from "@/components/products/ProductGallery";
import ProductActionButtons from "@/components/products/ProductActionButtons";
import FeaturedProductCard from "@/components/products/FeaturedProductCard";

interface ProductPageProps {
  params: {
    category: string;
    subcategory: string;
    product: string;
  };
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({
    category: p.categorySlug,
    subcategory: p.subcategorySlug,
    product: p.slug,
  }));
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = PRODUCTS.find((p) => p.slug === params.product);
  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: `${product.name} | MoRTH & IRC Certified Manufacturer India`,
    description: product.shortDesc,
    alternates: {
      canonical: `${SITE_CONFIG.url}/products/${product.categorySlug}/${product.subcategorySlug}/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} | Indkare Road & Railway Safety`,
      description: product.shortDesc,
      images: [
        {
          url: product.images.main,
          alt: product.name,
        },
      ],
    },
  };
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const product = PRODUCTS.find((p) => p.slug === params.product);
  if (!product) {
    notFound();
  }

  const category = CATEGORIES.find((c) => c.slug === product.categorySlug);
  const subcategory = category?.subcategories.find(
    (s) => s.slug === product.subcategorySlug
  );

  const relatedProducts = PRODUCTS.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  ).slice(0, 3);

  // Schema.org Product Structured Data WITHOUT PRICES OR OFFERS (Strict Adherence)
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [
      `${SITE_CONFIG.url}${product.images.main}`,
      `${SITE_CONFIG.url}${product.images.closeup}`,
    ],
    description: product.shortDesc,
    sku: product.slug,
    mpn: `IND-${product.id}`,
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.name,
    },
    manufacturer: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
    material: product.materials.join(", "),
    // STRICT RULE: No "offers" or "price" field whatsoever
  };

  // Breadcrumbs Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${SITE_CONFIG.url}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: category?.name || "Category",
        item: `${SITE_CONFIG.url}/products/${category?.slug}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: product.name,
        item: `${SITE_CONFIG.url}/products/${product.categorySlug}/${product.subcategorySlug}/${product.slug}`,
      },
    ],
  };

  // FAQ Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: product.faqs.map((faq) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="bg-slate-50 min-h-screen">
        {/* Breadcrumb Navigation Bar */}
        <div className="bg-navy-950 text-slate-300 py-3.5 border-b border-navy-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-xs font-semibold flex items-center space-x-2 overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-yellow-brand transition-colors">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-yellow-brand transition-colors">Products</Link>
            <span>/</span>
            <Link
              href={`/products/${category?.slug}`}
              className="hover:text-yellow-brand transition-colors"
            >
              {category?.name}
            </Link>
            <span>/</span>
            <Link
              href={`/products/${category?.slug}/${subcategory?.slug}`}
              className="hover:text-yellow-brand transition-colors"
            >
              {subcategory?.name}
            </Link>
            <span>/</span>
            <span className="text-yellow-brand">{product.name}</span>
          </div>
        </div>

        {/* Product Showcase Top Hero Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Column: Interactive Product Gallery */}
            <div className="lg:col-span-7">
              <ProductGallery productName={product.name} images={product.images} />
            </div>

            {/* Right Column: Key Details & Quotation Request */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                {/* Standards Pill */}
                <div className="flex flex-wrap gap-2">
                  {product.standards.map((std, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-0.5 rounded-full bg-navy-100 text-navy-900 text-xs font-bold border border-navy-200 flex items-center"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-navy-700 mr-1" />
                      {std}
                    </span>
                  ))}
                </div>

                <h1 className="text-2xl sm:text-3xl font-black font-heading text-navy-900 leading-snug">
                  {product.name}
                </h1>

                <p className="text-sm text-industrial-muted leading-relaxed">
                  {product.shortDesc}
                </p>
              </div>

              {/* Action Buttons Box */}
              <ProductActionButtons product={product} />

              {/* Quick Assurance Badges */}
              <div className="grid grid-cols-2 gap-3 text-xs text-slate-600 pt-2">
                <div className="flex items-center space-x-2">
                  <FileCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>NABL Test Reports</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>MoRTH 811 Compliant</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>All-India Freight Dispatch</span>
                </div>
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Manufacturer Warranty</span>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Specifications & In-Depth Details */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Technical Specification Table */}
            <div className="lg:col-span-2 space-y-8">
              {/* Product Detailed Overview */}
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <h2 className="text-xl font-black font-heading text-navy-900 border-b border-slate-100 pb-3">
                  Product Engineering Overview
                </h2>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {product.detailedDesc}
                </p>
              </div>

              {/* Specification Table (Scrollable on small screens) */}
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h2 className="text-xl font-black font-heading text-navy-900">
                    Technical Specification Table
                  </h2>
                  <span className="text-xs font-bold text-slate-500">
                    * Laboratory Verified Specs
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <tbody>
                      {product.specifications.map((spec, idx) => (
                        <tr
                          key={idx}
                          className={idx % 2 === 0 ? "bg-slate-50/70" : "bg-white"}
                        >
                          <td className="py-3 px-4 font-bold text-slate-700 border-b border-slate-200/80 w-1/3">
                            {spec.key}
                          </td>
                          <td className="py-3 px-4 text-navy-900 font-semibold border-b border-slate-200/80">
                            {spec.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Applications & Materials Construction */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Applications */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                  <h3 className="text-base font-black font-heading text-navy-900 flex items-center">
                    <Truck className="w-4 h-4 text-safetyOrange-brand mr-2" />
                    Recommended Applications
                  </h3>
                  <ul className="space-y-2 text-xs text-slate-700">
                    {product.applications.map((app, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-yellow-brand shrink-0 mt-0.5" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Materials & Construction */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                  <h3 className="text-base font-black font-heading text-navy-900 flex items-center">
                    <Layers className="w-4 h-4 text-safetyOrange-brand mr-2" />
                    Materials &amp; Construction
                  </h3>
                  <ul className="space-y-2 text-xs text-slate-700">
                    {product.materials.map((mat, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-yellow-brand shrink-0 mt-0.5" />
                        <span>{mat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Product FAQs (AEO Question-based headings) */}
              <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                <h2 className="text-xl font-black font-heading text-navy-900 border-b border-slate-100 pb-3">
                  Product Technical FAQs
                </h2>
                <div className="space-y-4">
                  {product.faqs.map((faq, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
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

            {/* Sidebar: Standards Verification & Fast-Track Requisition */}
            <div className="space-y-6">
              {/* Compliance Certificate Box */}
              <div className="bg-navy-950 p-6 rounded-2xl text-white border-2 border-yellow-brand space-y-4 shadow-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-navy-800 text-yellow-brand flex items-center justify-center border border-navy-700">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Standard Compliance</h3>
                    <p className="text-xs text-slate-400">Tender Verification Ready</p>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-300">
                  <p>
                    Complies with standard engineering tender clauses across NHAI packages, state PWD corridors, and Indian Railway divisions.
                  </p>
                  <p className="text-yellow-brand font-semibold">
                    Standards: {product.standards.join(", ")}
                  </p>
                </div>

                <Link
                  href={`/request-quote?product=${encodeURIComponent(product.name)}`}
                  className="block text-center w-full py-3 rounded-lg bg-yellow-brand hover:bg-yellow-hover text-navy-950 font-bold text-xs tracking-wide transition-colors"
                >
                  Request BOQ Quotation
                </Link>
              </div>

              {/* Related Products in this Category */}
              {relatedProducts.length > 0 && (
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
                  <h3 className="text-sm font-black font-heading text-navy-900 uppercase tracking-wider">
                    Related Safety Products
                  </h3>
                  <div className="space-y-3">
                    {relatedProducts.map((rel) => (
                      <Link
                        key={rel.id}
                        href={`/products/${rel.categorySlug}/${rel.subcategorySlug}/${rel.slug}`}
                        className="block p-3 rounded-lg bg-slate-50 hover:bg-yellow-subtle border border-slate-200 transition-colors group"
                      >
                        <p className="text-xs font-bold text-navy-900 group-hover:text-safetyOrange-brand">
                          {rel.name}
                        </p>
                        <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                          {rel.shortDesc}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
