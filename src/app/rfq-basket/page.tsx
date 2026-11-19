"use client";

import React from "react";
import Link from "next/link";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { Package, Trash2, ArrowRight, ShieldCheck, Send } from "lucide-react";
import ContactEnquiryForm from "@/components/enquiry/ContactEnquiryForm";

export default function RfqBasketPage() {
  const { items, removeItem, updateQuantity, updateUnit, clearBasket } = useRfqBasket();

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="border-b border-slate-200 pb-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-safetyOrange-brand uppercase tracking-wider mb-2">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-slate-500">RFQ Quotation Basket</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-navy-900 font-heading">
            Consolidated B2B Quotation Basket
          </h1>
          <p className="text-xs sm:text-sm text-industrial-muted mt-1">
            Review your selected infrastructure safety items, specify tender quantities, and submit for an official consolidated quotation.
          </p>
        </div>

        {items.length === 0 ? (
          <div className="p-12 rounded-2xl bg-white border border-dashed border-slate-300 text-center space-y-4">
            <Package className="w-12 h-12 text-slate-400 mx-auto" />
            <h2 className="text-lg font-bold text-navy-900">
              Your Quotation Basket is Currently Empty
            </h2>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Browse our product categories and click &quot;Add to RFQ&quot; on any item to build a multi-product project proposal.
            </p>
            <div className="pt-2">
              <Link
                href="/products"
                className="inline-flex items-center px-6 py-3 rounded-lg bg-yellow-brand text-navy-950 font-bold text-xs"
              >
                <span>Browse Products Catalogue</span>
                <ArrowRight className="ml-1.5 w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Basket Items */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-sm font-black text-navy-900 uppercase tracking-wider">
                  Selected Requisition Items ({items.length})
                </h2>
                <button
                  type="button"
                  onClick={clearBasket}
                  className="text-xs text-red-500 hover:underline font-semibold"
                >
                  Clear All Items
                </button>
              </div>

              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.productId}
                    className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm space-y-3"
                  >
                    <div className="flex items-start justify-between">
                      <h3 className="text-sm font-bold text-navy-900">
                        {item.productName}
                      </h3>
                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        className="text-slate-400 hover:text-red-500 p-1"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center space-x-3 pt-1 border-t border-slate-100">
                      <div className="flex-1">
                        <label className="text-[11px] font-semibold text-slate-500 block mb-1">
                          Requisition Qty:
                        </label>
                        <input
                          type="number"
                          min={1}
                          value={item.quantity}
                          onChange={(e) =>
                            updateQuantity(
                              item.productId,
                              parseInt(e.target.value) || 1
                            )
                          }
                          className="w-full bg-slate-50 border border-slate-300 rounded px-2.5 py-1 text-sm font-bold text-navy-900 focus:outline-none focus:border-yellow-brand"
                        />
                      </div>

                      <div className="w-32">
                        <label className="text-[11px] font-semibold text-slate-500 block mb-1">
                          Unit:
                        </label>
                        <select
                          value={item.unit}
                          onChange={(e) =>
                            updateUnit(item.productId, e.target.value)
                          }
                          className="w-full bg-slate-50 border border-slate-300 rounded px-2 py-1 text-xs text-navy-900 focus:outline-none focus:border-yellow-brand"
                        >
                          <option value="Nos">Nos</option>
                          <option value="Metres">Metres</option>
                          <option value="Kilometres">Kilometres</option>
                          <option value="Sets">Sets</option>
                          <option value="Tonnes">Tonnes</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-600 space-y-1">
                <p className="font-bold text-navy-900">Commercial Note:</p>
                <p>
                  Official price schedule will include factory dispatch rate, GST (18%), and destination freight breakdown.
                </p>
              </div>
            </div>

            {/* Right Column: Submission Form */}
            <div className="lg:col-span-6">
              <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-md">
                <h2 className="text-base font-black text-navy-900 font-heading mb-4 pb-2 border-b border-slate-100">
                  Submit Consolidated Project RFQ
                </h2>
                <ContactEnquiryForm />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
