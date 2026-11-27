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
  Users,
  Briefcase,
  Star,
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

        {/* Leadership & Management */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-black uppercase text-safetyOrange-brand tracking-wider">
              Leadership &amp; Management
            </span>
            <h2 className="text-3xl font-black text-navy-900 font-heading">
              Meet Our Managing Directors
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our leadership team brings over four decades of combined expertise in highway infrastructure, railway safety systems, quality assurance, and strategic procurement across India&apos;s transportation sector.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* David */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="relative h-72 bg-navy-950">
                {/* TODO: replace with real director photo */}
                <Image
                  src={IMAGES.about.directors.david.src}
                  alt={IMAGES.about.directors.david.alt}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <h3 className="text-xl font-black font-heading">David</h3>
                  <p className="text-xs text-yellow-brand font-bold uppercase tracking-wider">
                    Managing Director
                  </p>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-navy-900">
                  <Briefcase className="w-4 h-4 text-safetyOrange-brand" />
                  <span>20+ Years Experience in Roads &amp; Railways</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Spearheaded highway safety infrastructure projects across multiple NHAI expressway corridors and national highway packages.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Deep domain expertise in MoRTH Section 800/811, IRC:SP:84, and Indian Railways safety standards for crash barrier and signaling systems.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Built strategic partnerships with India&apos;s leading EPC contractors, transport authorities, and state highway departments.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Led end-to-end execution of crash barrier, solar road stud, and high mast lighting supply operations for major expressway and railway packages.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Instrumental in establishing the company&apos;s reputation as a trusted supplier for Bharatmala Pariyojana and Sagarmala corridor projects.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Harikanth */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="relative h-72 bg-navy-950">
                {/* TODO: replace with real director photo */}
                <Image
                  src={IMAGES.about.directors.harikanth.src}
                  alt={IMAGES.about.directors.harikanth.alt}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <h3 className="text-xl font-black font-heading">Harikanth</h3>
                  <p className="text-xs text-yellow-brand font-bold uppercase tracking-wider">
                    Director — Quality &amp; Procurement
                  </p>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-navy-900">
                  <Briefcase className="w-4 h-4 text-safetyOrange-brand" />
                  <span>25+ Years Experience in Quality &amp; Procurement</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-600 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Oversees end-to-end quality assurance and testing protocols for all road and railway safety products including crash barriers, solar studs, and signaling equipment.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Manages vendor development, raw material procurement, and strategic sourcing of galvanized steel, polycarbonate lenses, and solar components.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Ensures full compliance with IS 4759, ASTM D4280, RDSO specifications, and MoRTH standards across every production batch and shipment.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Instrumental in building and maintaining the company&apos;s ISO 9001:2015 certified Quality Management System with NABL-accredited test reporting.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>Established robust procurement networks across India ensuring timely delivery and cost-efficient supply chain operations for large-scale highway and railway projects.</span>
                  </li>
                </ul>
              </div>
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
