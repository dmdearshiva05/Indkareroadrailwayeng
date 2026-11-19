import React, { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  FileText,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Phone,
  MessageCircle,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import ContactEnquiryForm from "@/components/enquiry/ContactEnquiryForm";

export const metadata: Metadata = {
  title: "Request a B2B Quote | Tender BOQ Rates & Technical Compliance",
  description:
    "Request official quotations for MoRTH and IRC compliant highway crash barriers, road studs, solar blinkers, and high mast lights. 24h technical sales turnaround.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/request-quote`,
  },
};

function QuoteFormContainer({
  searchParams,
}: {
  searchParams?: { product?: string };
}) {
  const preselected = searchParams?.product;

  return (
    <div className="bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-md space-y-6">
      <div className="space-y-1 border-b border-slate-100 pb-4">
        <span className="text-xs font-black uppercase text-safetyOrange-brand tracking-wider">
          Official B2B Tender Requisition
        </span>
        <h2 className="text-2xl font-black text-navy-900 font-heading">
          Project Quotation &amp; Specification Request
        </h2>
        <p className="text-xs text-slate-500">
          Direct factory rates. Zero prices displayed online to protect contractor bidding integrity.
        </p>
      </div>

      <ContactEnquiryForm preselectedProduct={preselected} />
    </div>
  );
}

export default function RequestQuotePage({
  searchParams,
}: {
  searchParams?: { product?: string };
}) {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-navy-950 text-white py-14 lg:py-20 border-b-4 border-yellow-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-yellow-brand uppercase tracking-wider">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-slate-300">Request a Quote</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight">
            Fast-Track B2B Quotation Desk
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Consolidated commercial proposals for infrastructure tenders, NHAI packages, and railway contracts. Full compliance with IRC:SP:84 and MoRTH Section 811.
          </p>

          <div className="pt-2 flex flex-wrap gap-4 text-xs text-slate-400">
            <span className="flex items-center text-yellow-brand">
              <Clock className="w-4 h-4 mr-1.5" />
              Response Guarantee: Within 24 Business Hours
            </span>
            <span className="flex items-center">
              <ShieldCheck className="w-4 h-4 text-emerald-400 mr-1.5" />
              NABL Mill Test Certificates Included
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Suspense fallback={<div className="p-12 text-center text-slate-500">Loading quotation form...</div>}>
          <QuoteFormContainer searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
