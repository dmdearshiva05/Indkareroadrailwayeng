import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ShieldCheck,
  Award,
  Factory,
  HardHat,
  Truck,
  CheckCircle2,
  Phone,
  MessageCircle,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { IMAGES } from "@/config/images";

export const metadata: Metadata = {
  title: "About Us | Infrastructure Safety Engineering & Manufacturing",
  description:
    "Learn about Indkare Road & Railway Safety Eng, certified manufacturer of MoRTH and IRC compliant highway safety equipment, crash barriers, and railway signaling products.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Header */}
      <div className="bg-navy-950 text-white py-16 lg:py-24 border-b-4 border-yellow-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-yellow-brand uppercase tracking-wider">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-slate-300">About Us</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight">
            Pioneering Safer Highways &amp; Railways Across India
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Indkare Road &amp; Railway Safety Eng is a specialized engineering manufacturer delivering tested, certified road safety infrastructure and railway perimeter protection equipment to India&apos;s leading EPC contractors and transport authorities.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Company Overview & Facility */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-black uppercase text-safetyOrange-brand tracking-wider">
              Engineering Heritage &amp; Vision
            </span>
            <h2 className="text-3xl font-black text-navy-900 font-heading">
              Built on Precision, Standard Compliance, and Zero Compromise
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">
              India&apos;s rapid transportation infrastructure transformation requires safety systems engineered for high traffic densities, varying environmental conditions, and strict government compliance.
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              At Indkare, our continuous cold-roll forming lines, dedicated hot-dip galvanizing baths, and optical testing laboratories guarantee that every W-beam barrier, solar road stud, and median delineator meets the exact dimensional, structural, and photometric specifications mandated by MoRTH and IRC guidelines.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-1">
                <p className="text-2xl font-black text-navy-900 font-heading">15,000+ km</p>
                <p className="text-xs text-industrial-muted">Highway Corridor Safety Supplied</p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-slate-200 shadow-sm space-y-1">
                <p className="text-2xl font-black text-navy-900 font-heading">100%</p>
                <p className="text-xs text-industrial-muted">MoRTH &amp; IRC Batch Audited</p>
              </div>
            </div>
          </div>

          <div className="relative h-96 rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-navy-950">
            {/* TODO: replace with real product photo */}
            <Image
              src={IMAGES.about.factory.src}
              alt={IMAGES.about.factory.alt}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="text-xs font-bold text-yellow-brand uppercase">
                Facility Placeholder
              </p>
              <p className="text-sm font-semibold">
                Heavy Manufacturing &amp; Quality Inspection Facility
              </p>
            </div>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-black uppercase text-safetyOrange-brand tracking-wider">
              Core Capabilities
            </span>
            <h2 className="text-3xl font-black text-navy-900 font-heading">
              Our Manufacturing &amp; Testing Pillars
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-navy-900 text-yellow-brand flex items-center justify-center">
                <Factory className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-navy-900">
                Continuous Roll Forming
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                State-of-the-art cold roll-forming lines capable of producing high-tensile W-Beam and Thrie-Beam crash barrier sections with consistent rib dimensions and bolt-hole alignments.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-navy-900 text-yellow-brand flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-navy-900">
                Hot-Dip Galvanizing Unit
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                High-capacity structural galvanizing baths applying minimum 550 g/m² (85 microns) uniform zinc coatings in full conformance with IS 4759 and AASHTO M180 standards.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="w-12 h-12 rounded-xl bg-navy-900 text-yellow-brand flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-navy-900">
                Photometric &amp; Load Testing
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                In-house hydraulic compressive testing bench (&gt; 30-tonne capacity) and retroreflective optical goniometer verifying luminous candela values as per ASTM D4280.
              </p>
            </div>
          </div>
        </div>

        {/* Corporate Address & Credentials Notice */}
        <div className="p-8 rounded-2xl bg-white border border-slate-200 space-y-4">
          <h3 className="text-lg font-bold text-navy-900">
            Corporate Verification &amp; Statutory Details
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600">
            <div>
              <p className="font-bold text-slate-800">GST Registration:</p>
              <p>{SITE_CONFIG.contact.gstin}</p>
            </div>
            <div>
              <p className="font-bold text-slate-800">MSME Registration:</p>
              <p>{SITE_CONFIG.contact.msmeReg}</p>
            </div>
            <div>
              <p className="font-bold text-slate-800">Quality Management System:</p>
              <p>ISO 9001:2015 Standards Compliant</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
