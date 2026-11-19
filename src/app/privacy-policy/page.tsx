import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Indkare Road & Railway Safety Eng",
  description: "Privacy policy for Indkare Road & Railway Safety Eng B2B platform.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 sm:p-12 rounded-2xl border border-slate-200 shadow-sm space-y-6 text-sm text-slate-700 leading-relaxed">
          <div className="border-b border-slate-200 pb-4">
            <h1 className="text-3xl font-black text-navy-900 font-heading">
              Privacy Policy
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Effective Date: November 2026 | Indkare Road &amp; Railway Safety Eng
            </p>
          </div>

          <p>
            At {SITE_CONFIG.name}, we value the commercial confidentiality of our B2B clients, infrastructure contractors, and engineering partners. This Privacy Policy outlines how we collect, handle, and protect quotation and requisition data submitted across our web platform.
          </p>

          <h2 className="text-lg font-bold text-navy-900 pt-2">
            1. Information We Collect
          </h2>
          <p>
            When submitting a Request for Quotation (RFQ) or contacting our sales desk, we collect business contact details including your name, corporate organization, work email, telephone number, delivery city/state, and technical project requirements.
          </p>

          <h2 className="text-lg font-bold text-navy-900 pt-2">
            2. How We Use Your Information
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
            <li>To prepare customized B2B quotation sheets and technical compliance certificates.</li>
            <li>To coordinate direct factory freight logistics and delivery tracking.</li>
            <li>To verify tender qualifications and deliver laboratory Mill Test Certificates (MTC).</li>
            <li>To prevent fraud, automated spam submissions, and protect network integrity.</li>
          </ul>

          <h2 className="text-lg font-bold text-navy-900 pt-2">
            3. Confidentiality of Contractor Bidding
          </h2>
          <p>
            We strictly do not sell, rent, or disclose contractor Bill-of-Quantities (BOQ), tender package numbers, or project pricing records to third parties. All commercial inquiries remain strictly between your organization and our technical sales division.
          </p>

          <h2 className="text-lg font-bold text-navy-900 pt-2">
            4. Contact Us
          </h2>
          <p>
            For any queries regarding your business data, please contact our compliance desk at{" "}
            <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-safetyOrange-brand font-bold underline">
              {SITE_CONFIG.contact.email}
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}
