import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ShieldCheck,
  Building2,
  FileCheck,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import ContactEnquiryForm from "@/components/enquiry/ContactEnquiryForm";

export const metadata: Metadata = {
  title: "Contact B2B Sales & Logistics Desk | Indkare Road & Railway Safety",
  description:
    "Get in touch with Indkare Road & Railway Safety Eng. Request formal quotations, technical specifications, and factory direct dispatches across India.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-navy-950 text-white py-14 lg:py-20 border-b-4 border-yellow-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-yellow-brand uppercase tracking-wider">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-slate-300">Contact Us</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight">
            Connect with Our Technical Sales Desk
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Need bill-of-quantities tender pricing, test certificates, or bulk site deliveries? Our engineering estimation desk responds within 24 hours.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Contact Cards & Location */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-black uppercase text-safetyOrange-brand tracking-wider">
                Direct Channels
              </span>
              <h2 className="text-2xl font-black text-navy-900 font-heading">
                Factory &amp; Sales Communication Hub
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Contact our regional sales coordinators for tender documentation, product submittals, and consignment dispatch tracking.
              </p>
            </div>

            <div className="space-y-4">
              {/* Phone Card */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-navy-900 text-yellow-brand flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-navy-900">Primary Sales Lines</h3>
                  <p className="text-xs text-slate-500 mb-2">Available Mon–Sat: 9am – 7pm IST</p>
                  <div className="space-y-1">
                    <a
                      href={`tel:${SITE_CONFIG.contact.primaryPhoneRaw}`}
                      className="block text-sm font-bold text-navy-900 hover:text-safetyOrange-brand transition-colors"
                    >
                      {SITE_CONFIG.contact.primaryPhone}
                    </a>
                    <a
                      href={`tel:${SITE_CONFIG.contact.secondaryPhoneRaw}`}
                      className="block text-xs font-semibold text-slate-600 hover:text-navy-900"
                    >
                      Alt: {SITE_CONFIG.contact.secondaryPhone}
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-navy-900">WhatsApp Instant Desk</h3>
                  <p className="text-xs text-slate-500 mb-2">Instant BOQ &amp; Drawing Submittals</p>
                  <a
                    href={`https://wa.me/${SITE_CONFIG.contact.whatsappRaw}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-bold text-emerald-700 hover:underline"
                  >
                    <span>Chat on {SITE_CONFIG.contact.whatsapp}</span>
                  </a>
                </div>
              </div>

              {/* Email Card */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-navy-900 text-yellow-brand flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-navy-900">Official Tender Emails</h3>
                  <p className="text-xs text-slate-500 mb-2">Send tender schedules &amp; drawings</p>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="block text-sm font-bold text-navy-900 hover:text-safetyOrange-brand"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.supportEmail}`}
                    className="block text-xs text-slate-500 hover:underline"
                  >
                    {SITE_CONFIG.contact.supportEmail}
                  </a>
                </div>
              </div>

              {/* Works & Factory Address Card */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-navy-900 text-safetyOrange-brand flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="text-sm font-bold text-navy-900">Works &amp; Factory Address</h3>
                    <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-mono">
                      Placeholder
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {SITE_CONFIG.contact.address.line1}<br />
                    {SITE_CONFIG.contact.address.line2}<br />
                    {SITE_CONFIG.contact.address.city}, {SITE_CONFIG.contact.address.state} - {SITE_CONFIG.contact.address.pincode}
                  </p>
                </div>
              </div>
            </div>

            {/* Google Maps Embed Placeholder */}
            <div className="p-6 rounded-2xl bg-navy-900 text-white space-y-3 border border-navy-800">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold flex items-center">
                  <MapPin className="w-4 h-4 text-yellow-brand mr-1.5" />
                  Industrial Corridor Location
                </h3>
                <span className="text-[10px] text-yellow-brand border border-navy-700 px-2 py-0.5 rounded font-mono">
                  Interactive Map Placeholder
                </span>
              </div>
              <div className="h-44 rounded-xl bg-navy-950 flex flex-col items-center justify-center text-center p-4 border border-dashed border-navy-700">
                <Building2 className="w-8 h-8 text-slate-500 mb-2" />
                <p className="text-xs text-slate-300 font-semibold">
                  Industrial Development Corridor, Hyderabad
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Latitude: 17.3850° N, Longitude: 78.4867° E (Placeholder until client location pin is confirmed)
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Full B2B Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-md space-y-6">
              <div className="space-y-1 border-b border-slate-100 pb-4">
                <span className="text-xs font-black uppercase text-safetyOrange-brand tracking-wider">
                  Request Official Quotation
                </span>
                <h2 className="text-2xl font-black text-navy-900 font-heading">
                  Submit Project Requisition
                </h2>
                <p className="text-xs text-slate-500">
                  Enter your required safety product quantities and delivery location for an official formal quote.
                </p>
              </div>

              <ContactEnquiryForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
