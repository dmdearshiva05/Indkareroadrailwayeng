"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  X,
  Trash2,
  Send,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Building2,
  MapPin,
  Phone,
  Mail,
  User,
  Package,
} from "lucide-react";
import { useRfqBasket } from "@/context/RfqBasketContext";
import { SITE_CONFIG } from "@/config/site";

export default function RfqBasketDrawer() {
  const {
    items,
    removeItem,
    updateQuantity,
    updateUnit,
    clearBasket,
    isDrawerOpen,
    setIsDrawerOpen,
  } = useRfqBasket();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [deliveryCity, setDeliveryCity] = useState("");
  const [state, setState] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    enquiryNumber: string;
    whatsappDirectLink: string;
  } | null>(null);

  if (!isDrawerOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (items.length === 0) {
      setErrorMsg("Please add at least one product to your quotation request.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        fullName,
        phone,
        email,
        companyName,
        deliveryCity,
        state,
        pinCode: pinCode || undefined,
        message: message || undefined,
        products: items.map((i) => ({
          productId: i.productId,
          productName: i.productName,
          quantity: Number(i.quantity),
          unit: i.unit,
        })),
        sourcePage: typeof window !== "undefined" ? window.location.pathname : "rfq-basket",
        website_url_check: honeypot,
      };

      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit quotation request");
      }

      setSuccessData({
        enquiryNumber: data.enquiryNumber,
        whatsappDirectLink: data.whatsappDirectLink,
      });
      clearBasket();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong. Please try again or WhatsApp us.";
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-navy-950/70 backdrop-blur-sm transition-opacity"
        onClick={() => setIsDrawerOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-lg bg-navy-900 border-l border-navy-800 text-slate-100 shadow-2xl flex flex-col">
          {/* Drawer Header */}
          <div className="p-5 border-b border-navy-800 flex items-center justify-between bg-navy-950">
            <div>
              <h2 className="text-lg font-black text-white flex items-center">
                <Package className="w-5 h-5 mr-2 text-yellow-brand" />
                B2B Quotation Request (RFQ)
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Official tender rates &amp; technical compliance sheet dispatch
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsDrawerOpen(false)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-navy-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Content */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            {successData ? (
              /* Success Screen */
              <div className="py-8 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Quotation Request Submitted!</h3>
                  <p className="text-sm text-yellow-brand font-mono font-bold mt-1">
                    Enquiry ID: {successData.enquiryNumber}
                  </p>
                  <p className="text-xs text-slate-300 mt-2 max-w-sm mx-auto leading-relaxed">
                    Our technical sales team has received your requisition. An official quotation with technical compliance specifications will be sent to your email and phone within 24 hours.
                  </p>
                </div>

                {/* Direct WhatsApp Instant Dispatch Fallback */}
                <div className="pt-4 border-t border-navy-800 space-y-3">
                  <p className="text-xs font-semibold text-slate-400">
                    Need instant priority confirmation?
                  </p>
                  <a
                    href={successData.whatsappDirectLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-2 w-full py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Send Requisition via WhatsApp</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSuccessData(null);
                    setIsDrawerOpen(false);
                  }}
                  className="text-xs text-slate-400 hover:text-white underline pt-2"
                >
                  Close this window
                </button>
              </div>
            ) : (
              /* Product Basket Review & Form */
              <>
                {/* Product Basket Items */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <span>Selected Products ({items.length})</span>
                    {items.length > 0 && (
                      <button
                        type="button"
                        onClick={clearBasket}
                        className="text-red-400 hover:underline flex items-center"
                      >
                        Clear All
                      </button>
                    )}
                  </div>

                  {items.length === 0 ? (
                    <div className="p-6 rounded-xl bg-navy-850 border border-dashed border-navy-700 text-center space-y-2">
                      <Package className="w-8 h-8 text-slate-500 mx-auto" />
                      <p className="text-sm font-semibold text-slate-300">
                        Your RFQ basket is currently empty.
                      </p>
                      <p className="text-xs text-slate-400">
                        Browse our product catalogue and click &quot;Add to RFQ Basket&quot; to build a multi-item quotation.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {items.map((item) => (
                        <div
                          key={item.productId}
                          className="p-3.5 rounded-lg bg-navy-850 border border-navy-700 space-y-2.5"
                        >
                          <div className="flex items-start justify-between">
                            <p className="text-sm font-bold text-white leading-snug">
                              {item.productName}
                            </p>
                            <button
                              type="button"
                              onClick={() => removeItem(item.productId)}
                              className="text-slate-400 hover:text-red-400 p-1"
                              title="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center space-x-3 pt-1">
                            <div className="flex-1">
                              <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                                Requisition Quantity:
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
                                className="w-full bg-navy-900 border border-navy-600 rounded px-2.5 py-1 text-sm font-bold text-yellow-brand focus:outline-none focus:border-yellow-brand"
                              />
                            </div>

                            <div className="w-32">
                              <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                                Unit:
                              </label>
                              <select
                                value={item.unit}
                                onChange={(e) =>
                                  updateUnit(item.productId, e.target.value)
                                }
                                className="w-full bg-navy-900 border border-navy-600 rounded px-2 py-1 text-xs text-white focus:outline-none focus:border-yellow-brand"
                              >
                                <option value="Nos">Nos (Pieces)</option>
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
                  )}
                </div>

                {/* Combined Enquiry Contact Details Form */}
                <form onSubmit={handleSubmit} className="space-y-4 pt-2">
                  <div className="border-t border-navy-800 pt-4">
                    <h3 className="text-sm font-black text-yellow-brand uppercase tracking-wider mb-3">
                      Quotation &amp; Delivery Details
                    </h3>

                    {errorMsg && (
                      <div className="p-3 mb-4 rounded-lg bg-red-950/80 border border-red-800 text-red-200 text-xs flex items-start space-x-2">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    {/* Honeypot anti-spam field */}
                    <input
                      type="text"
                      name="website_url_check"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">
                          Full Name *
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                          <input
                            type="text"
                            required
                            placeholder="e.g. Ramesh Kumar"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full pl-9 pr-3 py-2 bg-navy-800 border border-navy-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-brand"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-1">
                            Mobile No. (+91) *
                          </label>
                          <div className="relative">
                            <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                            <input
                              type="tel"
                              required
                              placeholder="9876543210"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              className="w-full pl-9 pr-3 py-2 bg-navy-800 border border-navy-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-brand"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-300 mb-1">
                            Work Email *
                          </label>
                          <div className="relative">
                            <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                            <input
                              type="email"
                              required
                              placeholder="name@company.com"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full pl-9 pr-3 py-2 bg-navy-800 border border-navy-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-brand"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">
                          Company / Contractor Organization *
                        </label>
                        <div className="relative">
                          <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                          <input
                            type="text"
                            required
                            placeholder="e.g. Larsen &amp; Toubro / Dilip Buildcon"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            className="w-full pl-9 pr-3 py-2 bg-navy-800 border border-navy-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-brand"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <div className="col-span-1">
                          <label className="block text-xs font-semibold text-slate-300 mb-1">
                            Delivery City *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Hyderabad"
                            value={deliveryCity}
                            onChange={(e) => setDeliveryCity(e.target.value)}
                            className="w-full px-2.5 py-2 bg-navy-800 border border-navy-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-brand"
                          />
                        </div>

                        <div className="col-span-1">
                          <label className="block text-xs font-semibold text-slate-300 mb-1">
                            State *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Telangana"
                            value={state}
                            onChange={(e) => setState(e.target.value)}
                            className="w-full px-2.5 py-2 bg-navy-800 border border-navy-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-brand"
                          />
                        </div>

                        <div className="col-span-1">
                          <label className="block text-xs font-semibold text-slate-300 mb-1">
                            PIN Code
                          </label>
                          <input
                            type="text"
                            placeholder="500001"
                            value={pinCode}
                            onChange={(e) => setPinCode(e.target.value)}
                            className="w-full px-2.5 py-2 bg-navy-800 border border-navy-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-brand"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">
                          Project / Tender Specific Notes
                        </label>
                        <textarea
                          rows={2}
                          placeholder="Provide tender package number, MoRTH clause requirements, or delivery schedule..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full px-3 py-2 bg-navy-800 border border-navy-700 rounded-lg text-sm text-white placeholder-slate-500 focus:outline-none focus:border-yellow-brand"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submission Action */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting || items.length === 0}
                      className="w-full py-3.5 px-4 rounded-lg bg-yellow-brand hover:bg-yellow-hover text-navy-950 font-black text-sm tracking-wide shadow-lg transition-all hover:shadow-yellowGlow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                    >
                      {isSubmitting ? (
                        <span>Processing Quotation Request...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit B2B Quotation Request</span>
                        </>
                      )}
                    </button>
                    <p className="text-[11px] text-slate-400 text-center mt-2">
                      Zero obligations. Technical specification sheet &amp; dispatch rates provided within 24h.
                    </p>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
