"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Check, FileText, ArrowRight, ShieldCheck } from "lucide-react";
import { ProductItem } from "@/data/categories";
import { useRfqBasket } from "@/context/RfqBasketContext";

interface FeaturedProductCardProps {
  product: ProductItem;
}

export default function FeaturedProductCard({ product }: FeaturedProductCardProps) {
  const { addItem, items } = useRfqBasket();
  const isInBasket = items.some((i) => i.productId === product.id);

  const handleAddToBasket = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      productSlug: product.slug,
      productName: product.name,
      categorySlug: product.categorySlug,
      image: product.images.main,
      quantity: 100, // sensible starting industrial batch
      unit: "Nos",
    });
  };

  return (
    <div className="group bg-white rounded-xl overflow-hidden border border-slate-200/90 shadow-card hover:shadow-cardHover transition-all duration-300 flex flex-col justify-between hover:-translate-y-1">
      <div>
        {/* Product Image Frame */}
        <Link
          href={`/products/${product.categorySlug}/${product.subcategorySlug}/${product.slug}`}
          className="relative block h-56 w-full bg-navy-950 overflow-hidden"
        >
          {/* TODO: replace with real product photo */}
          <Image
            src={product.images.main}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" />
          
          {/* Standards Compliance Pill */}
          {product.standards[0] && (
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-navy-900/90 text-yellow-brand text-[11px] font-bold tracking-wider uppercase border border-navy-700 flex items-center shadow-sm">
              <ShieldCheck className="w-3.5 h-3.5 mr-1 text-yellow-brand" />
              {product.standards[0]}
            </span>
          )}
        </Link>

        {/* Content Details */}
        <div className="p-6 space-y-3">
          <Link
            href={`/products/${product.categorySlug}/${product.subcategorySlug}/${product.slug}`}
          >
            <h3 className="text-base font-bold text-navy-900 group-hover:text-yellow-brand transition-colors line-clamp-2 leading-snug">
              {product.name}
            </h3>
          </Link>

          <p className="text-xs text-industrial-muted line-clamp-2 leading-relaxed">
            {product.shortDesc}
          </p>

          {/* Quick Specifications Preview */}
          <div className="pt-2 border-t border-slate-100 space-y-1.5">
            {product.specifications.slice(0, 2).map((spec, idx) => (
              <div key={idx} className="flex justify-between text-[11px]">
                <span className="text-slate-500 font-medium">{spec.key}:</span>
                <span className="text-navy-900 font-bold text-right truncate max-w-[170px]">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing Alternative & Action Buttons (Strict No Price Rule) */}
      <div className="p-6 pt-0 space-y-3">
        <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-center">
          <p className="text-[11px] font-bold text-navy-900 uppercase tracking-wider">
            Commercial Rates: <span className="text-safetyOrange-brand">Request a Quote</span>
          </p>
          <p className="text-[10px] text-slate-500">
            Tender bill-of-quantities &amp; freight dispatches
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {/* Add to RFQ Basket */}
          <button
            type="button"
            onClick={handleAddToBasket}
            className={`py-2 px-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-1 border ${
              isInBasket
                ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                : "bg-navy-900 hover:bg-navy-800 text-white border-navy-900"
            }`}
          >
            {isInBasket ? (
              <>
                <Check className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                <span>In RFQ Basket</span>
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 mr-1 text-yellow-brand" />
                <span>Add to RFQ</span>
              </>
            )}
          </button>

          {/* Direct Technical Details / Quote */}
          <Link
            href={`/products/${product.categorySlug}/${product.subcategorySlug}/${product.slug}`}
            className="py-2 px-2 rounded-lg bg-yellow-brand hover:bg-yellow-hover text-navy-950 text-xs font-black text-center transition-colors flex items-center justify-center space-x-1"
          >
            <span>Tech Specs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
