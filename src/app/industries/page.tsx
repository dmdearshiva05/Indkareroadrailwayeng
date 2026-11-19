import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ShieldCheck,
  Milestone,
  Train,
  Building,
  HardHat,
  Layers,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { IMAGES } from "@/config/images";

export const metadata: Metadata = {
  title: "Industries Served | National Highways, Railways & Metro Systems",
  description:
    "Indkare supplies road safety and railway safety systems tailored to National Highways (NHAI), Indian Railways, Metro Corporations, and EPC infrastructure contractors.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/industries`,
  },
};

const INDUSTRIES = [
  {
    id: "ind-1",
    name: "National Highways & Expressways (NHAI)",
    description: "High-speed access-controlled expressway corridors requiring heavy containment metal crash barriers (W-Beam & Thrie-Beam), active solar road studs, and trapezoidal median markers.",
    image: IMAGES.industries.highways.src,
    standards: ["IRC:SP:84", "MoRTH Section 811", "MoRTH Section 800"],
    keyProducts: ["W-Beam Crash Barrier", "360° Solar LED Road Stud", "Median Markers"],
  },
  {
    id: "ind-2",
    name: "Indian Railways & Freight Corridors",
    description: "Zonal railway networks and Dedicated Freight Corridors (DFCCIL) requiring RDSO-compliant 400mm solar level-crossing warning blinkers, approach signboards, and bridge parapet protection.",
    image: IMAGES.industries.railways.src,
    standards: ["RDSO/SPN/199", "IRC:93", "Railway Safety Rules"],
    keyProducts: ["400mm Solar Red Railway Blinker", "Track Warning Signs", "Bridge Parapets"],
  },
  {
    id: "ind-3",
    name: "Urban Metro Rail Corporations",
    description: "Elevated and at-grade rapid transit viaducts requiring impact-resistant structural railings, flexible spring posts for depot traffic management, and station perimeter delineation.",
    image: IMAGES.industries.metro.src,
    standards: ["Metro Design Guidelines", "IS 2062", "ASTM D4956"],
    keyProducts: ["Bridge Parapet Safety Rails", "Spring Post Delineators", "Speed Breakers"],
  },
  {
    id: "ind-4",
    name: "EPC Highway Contractors & Concessionaires",
    description: "Turnkey package procurement with dedicated billing of quantities (BOQ), full Mill Test Certificates (MTC), and coordinated site truck dispatches to keep road paving schedules on track.",
    image: IMAGES.industries.contractors.src,
    standards: ["Tender BOQ Compliance", "NABL Test Reports", "ISO 9001:2015"],
    keyProducts: ["Bulk Crash Barrier Packages", "Road Studs Consignments", "Fasteners & Spacers"],
  },
  {
    id: "ind-5",
    name: "Smart Cities & Municipal Corporations",
    description: "Integrated urban traffic calming systems including 300mm solar amber blinkers, 16m/30m high-mast lighting towers for public junctions, and integrated solar street lights.",
    image: IMAGES.industries.smartCities.src,
    standards: ["IRC:93", "IS 875 Wind Loads", "MNRE Guidelines"],
    keyProducts: ["High Mast Lighting Towers", "300mm Solar Blinkers", "Solar Street Lights"],
  },
];

export default function IndustriesPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-navy-950 text-white py-14 lg:py-20 border-b-4 border-yellow-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-yellow-brand uppercase tracking-wider">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-slate-300">Industries Served</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight">
            Industries &amp; Infrastructure Sectors We Serve
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Engineered safety solutions manufactured to meet the specific technical codes, testing protocols, and tender mandates of India&apos;s infrastructure sectors.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="grid grid-cols-1 gap-12">
          {INDUSTRIES.map((ind, idx) => (
            <div
              key={ind.id}
              className={`bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                idx % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="lg:col-span-5 relative h-72 sm:h-80 w-full bg-navy-950">
                <Image
                  src={ind.image}
                  alt={ind.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {ind.standards.map((std, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-0.5 rounded-full bg-navy-100 text-navy-900 text-xs font-bold border border-navy-200"
                    >
                      {std}
                    </span>
                  ))}
                </div>

                <h2 className="text-2xl font-black text-navy-900 font-heading">
                  {ind.name}
                </h2>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {ind.description}
                </p>

                <div className="pt-2 border-t border-slate-100">
                  <p className="text-xs font-bold uppercase text-slate-500 mb-2">
                    Key Equipment Supplied:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {ind.keyProducts.map((p, pIdx) => (
                      <span
                        key={pIdx}
                        className="px-3 py-1 rounded-lg bg-slate-100 text-navy-900 text-xs font-semibold"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <Link
                    href={`/request-quote?sector=${encodeURIComponent(ind.name)}`}
                    className="inline-flex items-center px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-yellow-brand font-bold text-xs tracking-wide transition-colors"
                  >
                    <span>Request Sector Quotation Package</span>
                    <ArrowRight className="ml-1.5 w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
