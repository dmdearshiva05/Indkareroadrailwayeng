import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ShieldCheck,
  Award,
  FileCheck,
  CheckCircle2,
  HardHat,
  ArrowRight,
  Layers,
  Scale,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { IMAGES } from "@/config/images";

export const metadata: Metadata = {
  title: "Quality & Standards Compliance | MoRTH, IRC & RDSO Certified",
  description:
    "Review Indkare's technical compliance with MoRTH Section 811, IRC:SP:84, ASTM D4280, and RDSO specifications for highway and railway safety infrastructure.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/quality-certifications`,
  },
};

export default function QualityCertificationsPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-navy-950 text-white py-14 lg:py-20 border-b-4 border-yellow-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-yellow-brand uppercase tracking-wider">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-slate-300">Quality &amp; Standards</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight">
            Quality Assurance &amp; Standards Compliance
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Infrastructure safety leaves no room for second guesses. Every Indkare production run undergoes stringent chemical, mechanical, and optical testing to satisfy Indian and international regulatory mandates.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Standards Grid */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-black uppercase text-safetyOrange-brand tracking-wider">
              Statutory Accreditations
            </span>
            <h2 className="text-3xl font-black text-navy-900 font-heading">
              Governing Highway &amp; Railway Codes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-lg bg-navy-900 text-yellow-brand flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-navy-900">
                MoRTH Section 811
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Mandates cold-rolled galvanized steel W-beam and Thrie-beam crash barrier dimensions, yield strengths (&gt; 250 N/mm²), and minimum 550 g/m² zinc coating masses.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-lg bg-navy-900 text-yellow-brand flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-navy-900">
                IRC:SP:84 &amp; IRC:SP:99
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Indian Roads Congress Manual of Specifications &amp; Standards for 4-lane and 6-lane Expressways governing raised pavement markers and barrier containment levels.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-lg bg-navy-900 text-yellow-brand flex items-center justify-center">
                <FileCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-navy-900">
                ASTM D4280 &amp; ASTM D4956
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                International standard specifications for non-plowable raised retroreflective pavement markers, impact resistance, and microprismatic optical retroreflectance.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-lg bg-navy-900 text-yellow-brand flex items-center justify-center">
                <HardHat className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-navy-900">
                RDSO / SPN / 199 Guidelines
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Railway Research Designs and Standards Organisation signaling specifications for level crossing solar warning blinkers and high-flux optical beacons.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-lg bg-navy-900 text-yellow-brand flex items-center justify-center">
                <Scale className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-navy-900">
                IS 4759 &amp; IS 2062
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Indian Standard codes for hot-dip zinc coating on structural steel articles and Grade E250 / E350 high-tensile steel base metal chemical compositions.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-lg bg-navy-900 text-yellow-brand flex items-center justify-center">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-navy-900">
                ISO 9001:2015 QMS
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Certified quality management system ensuring batch traceability, systematic calibration, and documented non-conformance prevention.
              </p>
            </div>
          </div>
        </div>

        {/* Testing Methodology */}
        <div className="bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
            <div className="lg:col-span-2 space-y-3">
              <h2 className="text-2xl font-black text-navy-900 font-heading">
                Laboratory Testing Protocols &amp; Batch Documentation
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                Every Indkare consignment is dispatched alongside an official Quality Dossier comprising:
              </p>
            </div>
            <div className="relative h-44 w-full rounded-xl overflow-hidden border border-slate-200 bg-navy-950">
              <Image
                src={IMAGES.about.testingLab.src}
                alt={IMAGES.about.testingLab.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start space-x-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-navy-900 mb-0.5">Mill Test Certificate (MTC):</strong>
                Chemical composition verification (Carbon, Manganese, Sulphur, Phosphorus) and physical tensile test reports.
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start space-x-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-navy-900 mb-0.5">Zinc Mass Verification:</strong>
                Magnetic gauge and gravimetric stripping test results confirming &gt; 550 g/m² hot-dip zinc coating.
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start space-x-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-navy-900 mb-0.5">Hydraulic Compressive Testing:</strong>
                Proof of road stud crush load resistance exceeding 30 Metric Tonnes without body deformation or lens fracture.
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start space-x-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="block text-navy-900 mb-0.5">Optical Retroreflectance Test:</strong>
                Goniophotometer measurement of candela per lux retroreflective coefficients at standard entry and observation angles.
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              Need sample test certificates for your tender qualification submission?
            </p>
            <Link
              href="/request-quote"
              className="inline-flex items-center px-5 py-2.5 rounded-lg bg-yellow-brand text-navy-950 font-bold text-xs tracking-wide"
            >
              <span>Request Sample Compliance Pack</span>
              <ArrowRight className="ml-1.5 w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
