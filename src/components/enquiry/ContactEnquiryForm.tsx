"use client";

import React, { useState } from "react";
import {
  Send,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  Package,
} from "lucide-react";
import { PRODUCTS } from "@/data/categories";

interface ContactEnquiryFormProps {
  preselectedProduct?: string;
}

export default function ContactEnquiryForm({
  preselectedProduct,
}: ContactEnquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [deliveryCity, setDeliveryCity] = useState("");
  const [state, setState] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");

  // Product selection list
  const [selectedProducts, setSelectedProducts] = useState<
    { productName: string; quantity: number; unit: string }[]
  >([
    {
      productName: preselectedProduct || PRODUCTS[0].name,
      quantity: 100,
      unit: "Nos",
    },
  ]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    enquiryNumber: string;
    whatsappDirectLink: string;
  } | null>(null);

  const addProductRow = () => {
    setSelectedProducts((prev) => [
      ...prev,
      { productName: PRODUCTS[0].name, quantity: 100, unit: "Nos" },
    ]);
  };

  const removeProductRow = (idx: number) => {
    if (selectedProducts.length <= 1) return;
    setSelectedProducts((prev) => prev.filter((_, i) => i !== idx));
  };

  const updateProductRow = (
    idx: number,
    field: "productName" | "quantity" | "unit",
    value: string | number
  ) => {
    setSelectedProducts((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, [field]: value } : row))
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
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
        products: selectedProducts.map((p) => ({
          productName: p.productName,
          quantity: Number(p.quantity),
          unit: p.unit,
        })),
        sourcePage: typeof window !== "undefined" ? window.location.pathname : "contact-form",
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
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Submission error occurred";
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (successData) {
    return (
      <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="text-xl font-black text-navy-900">
          Quotation Requisition Received!
        </h3>
        <p className="text-sm font-bold text-emerald-700 font-mono">
          Enquiry ID: {successData.enquiryNumber}
        </p>
        <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
          Our technical estimation engineering team will prepare your formal quotation, material specification sheet, and freight breakdown within 24 hours.
        </p>

        <div className="pt-4 border-t border-emerald-200/60 max-w-md mx-auto space-y-2">
          <p className="text-xs text-slate-500 font-medium">
            For urgent tender submission deadlines:
          </p>
          <a
            href={successData.whatsappDirectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md transition-colors space-x-2"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Forward Requisition to WhatsApp Sales Desk</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {errorMsg && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Honeypot field */}
      <input
        type="text"
        name="website_url_check"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      {/* Personal & Organization Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Full Name *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Anand Sharma"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-navy-900 focus:outline-none focus:border-yellow-brand"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Company / Organization Name *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Highway Concessionaire / EPC Firm"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-navy-900 focus:outline-none focus:border-yellow-brand"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Mobile Number (+91) *
          </label>
          <input
            type="tel"
            required
            placeholder="9876543210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-navy-900 focus:outline-none focus:border-yellow-brand"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Work Email Address *
          </label>
          <input
            type="email"
            required
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-navy-900 focus:outline-none focus:border-yellow-brand"
          />
        </div>
      </div>

      {/* Product Selection Rows */}
      <div className="space-y-3 pt-2">
        <div className="flex justify-between items-center">
          <label className="text-xs font-black uppercase text-navy-900 tracking-wider">
            Products Required for Quotation
          </label>
          <button
            type="button"
            onClick={addProductRow}
            className="text-xs font-bold text-safetyOrange-brand hover:underline flex items-center"
          >
            <Plus className="w-3.5 h-3.5 mr-1" />
            Add Another Product
          </button>
        </div>

        <div className="space-y-2.5">
          {selectedProducts.map((row, idx) => (
            <div
              key={idx}
              className="p-3 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-12 gap-3 items-center"
            >
              <div className="col-span-12 sm:col-span-6">
                <select
                  value={row.productName}
                  onChange={(e) =>
                    updateProductRow(idx, "productName", e.target.value)
                  }
                  className="w-full px-2.5 py-2 bg-white border border-slate-300 rounded-lg text-xs font-bold text-navy-900 focus:outline-none focus:border-yellow-brand"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-span-6 sm:col-span-3">
                <input
                  type="number"
                  min={1}
                  value={row.quantity}
                  onChange={(e) =>
                    updateProductRow(
                      idx,
                      "quantity",
                      parseInt(e.target.value) || 1
                    )
                  }
                  className="w-full px-2.5 py-2 bg-white border border-slate-300 rounded-lg text-xs font-bold text-navy-900 focus:outline-none focus:border-yellow-brand"
                  placeholder="Qty"
                />
              </div>

              <div className="col-span-5 sm:col-span-2">
                <select
                  value={row.unit}
                  onChange={(e) =>
                    updateProductRow(idx, "unit", e.target.value)
                  }
                  className="w-full px-2 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-navy-900 focus:outline-none focus:border-yellow-brand"
                >
                  <option value="Nos">Nos</option>
                  <option value="Metres">Metres</option>
                  <option value="Kilometres">Kilometres</option>
                  <option value="Sets">Sets</option>
                  <option value="Tonnes">Tonnes</option>
                </select>
              </div>

              <div className="col-span-1 text-center">
                {selectedProducts.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeProductRow(idx)}
                    className="text-slate-400 hover:text-red-500 p-1"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Destination Location */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Delivery City *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Hyderabad"
            value={deliveryCity}
            onChange={(e) => setDeliveryCity(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-navy-900 focus:outline-none focus:border-yellow-brand"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            State / UT *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Telangana"
            value={state}
            onChange={(e) => setState(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-navy-900 focus:outline-none focus:border-yellow-brand"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            PIN Code
          </label>
          <input
            type="text"
            placeholder="500001"
            value={pinCode}
            onChange={(e) => setPinCode(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm text-navy-900 focus:outline-none focus:border-yellow-brand"
          />
        </div>
      </div>

      {/* Message / Tender Specifications */}
      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1">
          Tender Package / Specific Requirements
        </label>
        <textarea
          rows={3}
          placeholder="Mention tender package numbers, MoRTH clause requirements, delivery timeframes or special technical requests..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-navy-900 focus:outline-none focus:border-yellow-brand"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 px-6 rounded-xl bg-yellow-brand hover:bg-yellow-hover text-navy-950 font-black text-sm tracking-wide shadow-lg transition-all duration-200 hover:shadow-yellowGlow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
      >
        {isSubmitting ? (
          <span>Processing Official Quotation...</span>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Submit B2B Quotation Requisition</span>
          </>
        )}
      </button>

      <p className="text-[11px] text-slate-500 text-center">
        Completely free &amp; zero obligation. Commercial quotation and NABL-traceable test certificates dispatched within 24h.
      </p>
    </form>
  );
}
