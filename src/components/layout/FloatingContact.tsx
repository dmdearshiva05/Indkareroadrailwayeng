"use client";

import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, FileText } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useRfqBasket } from "@/context/RfqBasketContext";

export default function FloatingContact() {
  const { totalItemsCount, setIsDrawerOpen } = useRfqBasket();

  return (
    <>
      {/* Desktop & Tablet Floating Quick Action Buttons (Bottom Right) */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:flex flex-col space-y-3 print:hidden">
        {/* WhatsApp Button */}
        <a
          href={`https://wa.me/${SITE_CONFIG.contact.whatsappRaw}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-center w-13 h-13 p-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-emerald-300"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6 fill-current" />
          <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-navy-900 text-white text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
            Chat on WhatsApp
          </span>
        </a>

        {/* Direct Call Button */}
        <a
          href={`tel:${SITE_CONFIG.contact.primaryPhoneRaw}`}
          className="group relative flex items-center justify-center w-13 h-13 p-3.5 bg-navy-900 hover:bg-navy-800 text-yellow-brand rounded-full shadow-xl hover:shadow-2xl border border-navy-700 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-yellow-300"
          aria-label="Call Indkare Sales Team"
        >
          <Phone className="w-6 h-6" />
          <span className="absolute right-full mr-3 px-3 py-1.5 rounded-lg bg-navy-900 text-white text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
            Call: {SITE_CONFIG.contact.primaryPhone}
          </span>
        </a>
      </div>

      {/* Mobile Sticky Bottom Action Bar (Thumb-friendly & Safe Area) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-navy-950/95 backdrop-blur-md border-t border-navy-800 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-2xl print:hidden">
        <div className="grid grid-cols-3 gap-2">
          {/* Call Link */}
          <a
            href={`tel:${SITE_CONFIG.contact.primaryPhoneRaw}`}
            className="flex flex-col items-center justify-center py-2 px-1 rounded-lg bg-navy-850 hover:bg-navy-800 text-slate-100 font-bold text-[11px] min-h-[44px] transition-colors border border-navy-700"
          >
            <Phone className="w-4 h-4 text-yellow-brand mb-1" />
            <span>Call Sales</span>
          </a>

          {/* WhatsApp Link */}
          <a
            href={`https://wa.me/${SITE_CONFIG.contact.whatsappRaw}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center py-2 px-1 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-[11px] min-h-[44px] transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4 text-white mb-1" />
            <span>WhatsApp</span>
          </a>

          {/* RFQ / Get Quote Link */}
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="flex flex-col items-center justify-center py-2 px-1 rounded-lg bg-yellow-brand hover:bg-yellow-hover text-navy-950 font-black text-[11px] min-h-[44px] transition-colors shadow-sm"
          >
            <FileText className="w-4 h-4 text-navy-950 mb-1" />
            <span>RFQ Quote {totalItemsCount > 0 ? `(${totalItemsCount})` : ""}</span>
          </button>
        </div>
      </div>
    </>
  );
}
