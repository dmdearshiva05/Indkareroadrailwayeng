import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  ShieldCheck,
  MapPin,
  Truck,
  ArrowRight,
  HardHat,
  Train,
  Milestone,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Infrastructure Projects Showcase | Highway & Railway Safety Solutions",
  description:
    "Explore major road safety and railway safety infrastructure project applications supplied across India by Indkare Road & Railway Safety Eng.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/projects`,
  },
};

const PROJECT_SHOWCASE = [
  {
    id: "proj-1",
    title: "National Expressway Median & Shoulder Containment",
    sector: "National Highways (NHAI)",
    location: "South-Central Expressway Corridor",
    description: "Supply of MoRTH Section 811 certified hot-dip galvanized W-beam metal crash barriers and 360° solar road studs for high-speed multi-lane traffic safety.",
    products: ["Hot-Dip Galvanized W-Beam Barrier", "360° Solar LED Aluminium Road Studs"],
    image: "/images/projects/project-1.webp",
  },
  {
    id: "proj-2",
    title: "Railway Level Crossing Hazard Warning Signalization",
    sector: "Indian Railways",
    location: "Arterial Broad Gauge Railway Division",
    description: "Deployment of 400mm RDSO-compliant solar-powered red flashing signals to provide intense 1.5 km visibility alerts at busy highway-rail intersections.",
    products: ["400mm Solar Red Railway Crossing Blinker", "Retro-Reflective Warning Signs"],
    image: "/images/projects/project-2.webp",
  },
  {
    id: "proj-3",
    title: "Multi-Lane Toll Plaza & Junction High Mast Illumination",
    sector: "State Highway Concessionaire",
    location: "Western Logistics Freight Corridor",
    description: "Engineering and erection of 16m and 30m continuous-taper polygonal high mast lighting towers with double-drum motorized winch mechanisms.",
    products: ["16m Octagonal High Mast Lighting Tower", "300mm Solar Amber Blinkers"],
    image: "/images/projects/project-3.webp",
  },
  {
    id: "proj-4",
    title: "Elevated Flyover & Metro Viaduct Crash Transition",
    sector: "Urban Transit Infrastructure",
    location: "Metropolitan Ring Corridor",
    description: "Custom-fabricated structural bridge parapet steel railings, transition W-beam connectors, and flexible spring-back median delineators.",
    products: ["Bridge Parapet Steel Safety Railing", "Trapezoidal Polycarbonate Median Markers"],
    image: "/images/projects/project-4.webp",
  },
];

export default function ProjectsPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-navy-950 text-white py-14 lg:py-20 border-b-4 border-yellow-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-yellow-brand uppercase tracking-wider">
            <Link href="/" className="hover:underline">Home</Link>
            <span>/</span>
            <span className="text-slate-300">Projects Gallery</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight">
            Infrastructure Projects Gallery
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
            Showcasing highway packages, railway level crossing upgrades, and express freight corridors equipped with Indkare safety systems across India.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECT_SHOWCASE.map((proj) => (
            <div
              key={proj.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="relative h-64 w-full bg-navy-950 overflow-hidden">
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded bg-navy-900/90 text-yellow-brand text-xs font-bold border border-navy-700">
                    {proj.sector}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center text-xs text-slate-500 space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-safetyOrange-brand" />
                    <span>{proj.location}</span>
                  </div>

                  <h3 className="text-xl font-black text-navy-900 font-heading">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {proj.description}
                  </p>

                  <div className="pt-2 border-t border-slate-100">
                    <p className="text-[11px] font-bold uppercase text-slate-500 mb-1.5">
                      Key Products Supplied:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.products.map((p, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-0.5 rounded bg-slate-100 text-navy-900 text-[11px] font-semibold"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  href="/request-quote"
                  className="w-full py-2.5 px-4 rounded-lg bg-navy-900 hover:bg-navy-800 text-yellow-brand font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors"
                >
                  <span>Request Similar Project Package Quote</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
