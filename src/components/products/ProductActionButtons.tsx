"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Check, MessageCircle, FileText, Phone, Download } from "lucide-react";
import { ProductItem } from "@/data/categories";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { SITE_CONFIG } from "@/config/site";

interface ProductActionButtonsProps {
  product: ProductItem;
}

export default function ProductActionButtons({ product }: ProductActionButtonsProps) {
  const { addItem, items, setIsDrawerOpen } = useRfqBasket();
  const [quantity, setQuantity] = useState(100);
  const [unit, setUnit] = useState("Nos");

  const isInBasket = items.some((i) => i.productId === product.id);

  const handleAdd = () => {
    addItem({
      productId: product.id,
      productSlug: product.slug,
      productName: product.name,
      categorySlug: product.categorySlug,
      image: product.images.main,
      quantity,
      unit,
    });
  };

  const whatsappMessage = `*Product Quotation Enquiry - Indkare Safety*
Product: ${product.name}
Model Code: ${product.slug}
Estimated Quantity: ${quantity} ${unit}
Please provide technical compliance sheet and B2B pricing.`;

  return (
    <>
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-5">
        {/* Strictly No-Price Notice */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-1">
          <p className="text-xs font-bold text-navy-900 uppercase tracking-wider">
            Commercial Rates: <span className="text-safetyOrange-brand">Request a Quote</span>
          </p>
          <p className="text-xs text-industrial-muted">
            Direct manufacturer rates based on BOQ volume, steel index &amp; destination.
          </p>
        </div>

        {/* Quantity and Unit Selection */}
        <div className="flex items-center space-x-3">
          <div className="flex-1">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Required Quantity:
            </label>
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-sm font-bold text-navy-900 focus:outline-none focus:border-yellow-brand"
            />
          </div>

          <div className="w-36">
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Unit:
            </label>
            <select
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg px-2.5 py-2 text-xs font-semibold text-navy-900 focus:outline-none focus:border-yellow-brand"
            >
              <option value="Nos">Nos (Pieces)</option>
              <option value="Metres">Metres</option>
              <option value="Kilometres">Kilometres</option>
              <option value="Sets">Sets</option>
              <option value="Tonnes">Tonnes</option>
            </select>
          </div>
        </div>

        {/* Primary Action Buttons */}
        <div className="space-y-2.5 pt-2">
          {/* Add to RFQ Basket Button */}
          <button
            type="button"
            onClick={handleAdd}
            className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm tracking-wide transition-all shadow-md flex items-center justify-center space-x-2 ${
              isInBasket
                ? "bg-emerald-600 text-white hover:bg-emerald-700"
                : "bg-navy-900 hover:bg-navy-800 text-yellow-brand border border-navy-900"
            }`}
          >
            {isInBasket ? (
              <>
                <Check className="w-5 h-5 mr-1" />
                <span>In Your RFQ Basket — Review &amp; Send</span>
              </>
            ) : (
              <>
                <Plus className="w-5 h-5 mr-1 text-yellow-brand" />
                <span>Add to RFQ Basket</span>
              </>
            )}
          </button>

          {/* Instant WhatsApp Enquiry Button */}
          <a
            href={`https://wa.me/${SITE_CONFIG.contact.whatsappRaw}?text=${encodeURIComponent(
              whatsappMessage
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center space-x-2 transition-colors shadow-md"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Enquire on WhatsApp</span>
          </a>

          {/* Fast-Track Request Form Link */}
          <Link
            href={`/request-quote?product=${encodeURIComponent(product.name)}`}
            className="w-full py-3 px-4 rounded-xl bg-yellow-brand hover:bg-yellow-hover text-navy-950 font-black text-sm tracking-wide text-center block transition-colors shadow-sm"
          >
            Direct Tender RFQ Form
          </Link>
        </div>

        {/* Datasheet Download Provision */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <span className="flex items-center">
            <FileText className="w-4 h-4 text-slate-400 mr-1.5" />
            Technical Datasheet (PDF)
          </span>
          <a
            href={`https://wa.me/${SITE_CONFIG.contact.whatsappRaw}?text=${encodeURIComponent(
              `Please send technical datasheet PDF for ${product.name}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-navy-900 font-bold hover:text-safetyOrange-brand flex items-center"
          >
            <Download className="w-3.5 h-3.5 mr-1 text-yellow-brand" />
            Request PDF
          </a>
        </div>
      </div>

      {/* Sticky Mobile CTA for Product Detail Page */}
      <div className="sm:hidden fixed bottom-14 left-0 right-0 z-30 bg-navy-950/95 backdrop-blur-md border-t border-navy-800 p-2.5 shadow-2xl flex items-center gap-2">
        <button
          type="button"
          onClick={handleAdd}
          className="flex-1 py-2.5 px-3 rounded-lg bg-navy-850 border border-navy-700 text-yellow-brand font-bold text-xs flex items-center justify-center space-x-1"
        >
          <Plus className="w-4 h-4" />
          <span>Add to RFQ</span>
        </button>

        <a
          href={`https://wa.me/${SITE_CONFIG.contact.whatsappRaw}?text=${encodeURIComponent(
            whatsappMessage
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 px-3 rounded-lg bg-emerald-600 text-white font-bold text-xs flex items-center justify-center space-x-1 text-center"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
