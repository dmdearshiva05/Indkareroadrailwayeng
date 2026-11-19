import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions | Indkare Road & Railway Safety Eng",
  description: "Terms and conditions of commercial quotations and supply for Indkare Road & Railway Safety Eng.",
};

export default function TermsPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-sm space-y-6 text-sm text-slate-700 leading-relaxed">
          <div className="border-b border-slate-200 pb-4">
            <h1 className="text-3xl font-black text-navy-900 font-heading">
              Terms &amp; Conditions of Supply
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Effective Date: November 2026 | Indkare Road &amp; Railway Safety Eng
            </p>
          </div>

          <p>
            Welcome to {SITE_CONFIG.name}. By accessing this web catalogue or requesting commercial quotations, you agree to comply with the following B2B terms and commercial supply conditions.
          </p>

          <h2 className="text-lg font-bold text-navy-900 pt-2">
            1. Nature of Website &amp; Absolute No-Price Policy
          </h2>
          <p>
            This website serves exclusively as an industrial technical catalogue and B2B requisition portal. In accordance with standard heavy infrastructure procurement, product prices are not published on the website. Official commercial rates are issued solely through formal, written tender quotations based on current steel raw material indices, zinc coating mass, delivery locations, and consignment volumes.
          </p>

          <h2 className="text-lg font-bold text-navy-900 pt-2">
            2. Technical Compliance &amp; Standards
          </h2>
          <p>
            Product dimensions, tensile strengths, and photometric performance values detailed on this site are indicative of standard MoRTH, IRC, and RDSO requirements. Specific contract specifications, inspection agency testing (e.g. RITES, NABL labs), and project modifications must be confirmed in writing prior to purchase order issuance.
          </p>

          <h2 className="text-lg font-bold text-navy-900 pt-2">
            3. Quotation Validity
          </h2>
          <p>
            Due to market variations in structural steel coil and zinc pricing, formal written quotations provided by Indkare are generally valid for a period of 15 calendar days unless otherwise stated in the official commercial bid.
          </p>

          <h2 className="text-lg font-bold text-navy-900 pt-2">
            4. Delivery &amp; Freight Logistics
          </h2>
          <p>
            Dispatch schedules are subject to timely receipt of project site clearance, unloading permits, and confirmed delivery coordinates. Indkare coordinates all-India transport logistics via verified freight carriers.
          </p>
        </div>
      </div>
    </div>
  );
}
