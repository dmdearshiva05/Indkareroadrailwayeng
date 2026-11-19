import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { HelpCircle, ShieldCheck, FileText, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ) | Technical & Procurement Support",
  description:
    "Find answers to common questions about MoRTH 811 crash barriers, IRC:SP:84 solar road studs, tender quotations, and all-India site delivery timelines.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/faq`,
  },
};

const FAQ_CATEGORIES = [
  {
    category: "Standards & Technical Compliance",
    faqs: [
      {
        q: "What certifications do Indkare road safety products possess?",
        a: "Indkare road and railway safety products are engineered in compliance with MoRTH Section 800 and 811 specifications, Indian Roads Congress standards (IRC:SP:84, IRC:79, IRC:93), and RDSO signaling specifications with NABL accredited lab test reports.",
      },
      {
        q: "What is the zinc coating mass on Indkare metal beam crash barriers?",
        a: "Our crash barriers are hot-dip galvanized with a minimum zinc coating mass of 550 g/m² (approx 78–85 microns average thickness) as per IS 4759 and AASHTO M180, guaranteeing 20+ years of rust prevention in highway environments.",
      },
      {
        q: "What compressive load are your aluminium road studs tested to withstand?",
        a: "Indkare cast aluminium road studs are hydraulically load-tested to withstand compressive forces exceeding 30 Metric Tonnes, ensuring durability against heavy multi-axle freight trucks.",
      },
      {
        q: "Are the solar blinkers suitable for round-the-clock 24-hour operation?",
        a: "Yes. Our 300mm and 400mm solar warning blinkers can be configured for 24-hour continuous flashing or automatic dusk-to-dawn operation, with over 5 days of battery autonomy during heavy monsoons.",
      },
    ],
  },
  {
    category: "B2B Procurement & Tender Quotations",
    faqs: [
      {
        q: "Why are product prices not published on the website?",
        a: "As an industrial B2B manufacturer supplying tender quantities, prices fluctuate based on steel raw material indices, zinc mass requirements, order tonnage, and delivery destination. We provide exact custom quotations within 24 hours.",
      },
      {
        q: "How can contractors request a tender quotation for a project package?",
        a: "Contractors can submit their required bill-of-quantities (BOQ) via our online RFQ basket, contact form, or direct WhatsApp desk. Our engineering sales team returns a complete compliance quotation within 24 hours.",
      },
      {
        q: "Can I combine multiple safety products into a single quotation request?",
        a: "Yes. Use our RFQ basket to add multiple products—such as W-beam barriers, solar road studs, and median markers—with custom quantities and units to receive a consolidated quotation.",
      },
      {
        q: "Do you supply Mill Test Certificates (MTC) with material deliveries?",
        a: "Yes. Every consignment is dispatched with manufacturer NABL-traceable test certificates verifying chemical composition, tensile yield strength, and zinc coating thickness.",
      },
    ],
  },
  {
    category: "Logistics, Delivery & Site Support",
    faqs: [
      {
        q: "Does Indkare deliver across all states and union territories in India?",
        a: "Yes. Indkare operates a comprehensive freight logistics network delivering direct factory consignments to EPC project sites across all 28 Indian States and Union Territories.",
      },
      {
        q: "What are the typical lead times for standard highway crash barrier consignments?",
        a: "Standard W-Beam profiles and C-channel posts in standard lengths are typically dispatched within 48 to 72 hours from order finalization, while custom configurations are scheduled according to project timelines.",
      },
      {
        q: "Are installation hardware and fasteners included with the barriers?",
        a: "Yes. We supply complete crash barrier assemblies including Grade 4.6 or 8.8 hot-dip galvanized fasteners, oval shoulder button-head bolts, nuts, washers, and offset spacer brackets.",
      },
    ],
  },
];

export default function FaqPage() {
  const allFaqs = FAQ_CATEGORIES.flatMap((c) => c.faqs);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="bg-slate-50 min-h-screen">
        {/* Header */}
        <div className="bg-navy-950 text-white py-14 lg:py-20 border-b-4 border-yellow-brand">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <div className="flex items-center space-x-2 text-xs font-bold text-yellow-brand uppercase tracking-wider">
              <Link href="/" className="hover:underline">Home</Link>
              <span>/</span>
              <span className="text-slate-300">FAQ</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight">
              Frequently Asked Questions (FAQ)
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
              Find answers to technical compliance, tender specifications, testing certifications, and all-India site delivery questions.
            </p>
          </div>
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
          {FAQ_CATEGORIES.map((cat, idx) => (
            <div key={idx} className="space-y-6">
              <div className="border-b border-slate-200 pb-3">
                <h2 className="text-xl font-black text-navy-900 font-heading">
                  {cat.category}
                </h2>
              </div>

              <div className="space-y-4">
                {cat.faqs.map((faq, fIdx) => (
                  <div
                    key={fIdx}
                    className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm space-y-2"
                  >
                    <h3 className="text-base font-bold text-navy-900 flex items-start">
                      <HelpCircle className="w-5 h-5 text-yellow-brand mr-2.5 shrink-0 mt-0.5" />
                      <span>{faq.q}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-industrial-muted pl-8 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Need Further Information CTA */}
          <div className="p-8 rounded-2xl bg-navy-900 text-white border-2 border-yellow-brand text-center space-y-4 shadow-xl">
            <h3 className="text-2xl font-black font-heading">
              Have a Specific Tender or BOQ Technical Query?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
              Our civil highway estimation team is on call to review tender specifications and prepare customized technical submittal dossiers.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/request-quote"
                className="px-6 py-3 rounded-lg bg-yellow-brand hover:bg-yellow-hover text-navy-950 font-black text-xs tracking-wide transition-colors"
              >
                Request Technical BOQ Quote
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-lg bg-navy-800 hover:bg-navy-700 text-white font-bold text-xs border border-navy-600 transition-colors"
              >
                Contact Sales Desk
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
