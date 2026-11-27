import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  Award,
  ArrowRight,
  Phone,
  MessageCircle,
  FileText,
  CheckCircle2,
  Truck,
  HardHat,
  Layers,
  ChevronRight,
  Building,
  Train,
  Milestone,
  Check,
  Plus,
  HelpCircle,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { CATEGORIES, PRODUCTS } from "@/data/categories";
import { IMAGES } from "@/config/images";
import FeaturedProductCard from "@/components/products/FeaturedProductCard";

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured);

  // FAQ Schema for Homepage
  const homeFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What certifications do Indkare road safety products possess?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Indkare road and railway safety products are engineered in compliance with MoRTH Section 800 and 811 specifications, Indian Roads Congress standards (IRC:SP:84, IRC:79, IRC:93), and RDSO signaling specifications with NABL accredited lab test reports.",
        },
      },
      {
        "@type": "Question",
        name: "Does Indkare deliver road safety products across all states in India?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, Indkare supplies factory-direct consignments to infrastructure contractors, EPC concessionaires, and government agencies across all 28 Indian States and Union Territories with dedicated logistics support.",
        },
      },
      {
        "@type": "Question",
        name: "How can I obtain tender quotations and technical compliance sheets?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can request an official B2B quotation directly through our online RFQ basket, phone sales desk, or WhatsApp. Our engineering team dispatches comprehensive Bill-of-Quantities (BOQ) rates and compliance certificates within 24 hours.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
      />

      {/* 1. HERO BANNER */}
      <section className="relative bg-navy-950 text-white overflow-hidden border-b-4 border-yellow-brand min-h-[580px] lg:min-h-[720px] flex items-center">
        {/* Background Image with Deep Navy Industrial Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src={IMAGES.hero.desktop.src}
            alt={IMAGES.hero.desktop.alt}
            fill
            priority
            className="object-cover object-center opacity-30 mix-blend-luminosity filter contrast-125"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-900/75" />
          <div className="absolute inset-0 bg-[radial-gradient(#F5C400_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl space-y-6">
            {/* Accreditation Badge */}
            <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 rounded-full bg-navy-800/80 border border-yellow-brand/40 text-yellow-brand text-xs font-bold tracking-wide uppercase shadow-sm">
              <ShieldCheck className="w-4 h-4 text-yellow-brand" />
              <span>MoRTH • IRC • RDSO Certified Safety Manufacturing</span>
            </div>

            {/* Master Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading text-white tracking-tight leading-[1.12]">
              Engineered for <span className="text-yellow-brand">Safer Roads &amp; Railways</span> Across India
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
              Premier manufacturer and bulk infrastructure supplier of heavy-duty metal crash barriers, solar road studs, high mast lighting towers, and automated railway crossing safety systems.
            </p>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <Link
                href="/request-quote"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-yellow-brand hover:bg-yellow-hover text-navy-950 font-black text-base shadow-xl transition-all duration-200 hover:shadow-yellowGlow hover:-translate-y-0.5"
              >
                <span>Get Best Quote</span>
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>

              <a
                href={`https://wa.me/${SITE_CONFIG.contact.whatsappRaw}?text=${encodeURIComponent(
                  "Hello Indkare Sales Team, I would like to request technical specifications and B2B pricing for road/railway safety products."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-4 rounded-lg bg-navy-850 hover:bg-navy-800 text-white font-bold text-base border border-navy-700 hover:border-yellow-brand/50 transition-all duration-200 shadow-md"
              >
                <MessageCircle className="mr-2 w-5 h-5 text-emerald-400" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={`tel:${SITE_CONFIG.contact.primaryPhoneRaw}`}
                className="inline-flex items-center justify-center px-5 py-4 rounded-lg bg-navy-900/60 hover:bg-navy-800 text-slate-300 hover:text-white text-sm font-semibold border border-navy-800 transition-colors"
              >
                <Phone className="mr-2 w-4 h-4 text-yellow-brand" />
                <span>{SITE_CONFIG.contact.primaryPhone}</span>
              </a>
            </div>

            {/* Verified Statistics Grid */}
            <div className="pt-8 border-t border-navy-800/80 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {SITE_CONFIG.stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <p className="text-2xl sm:text-3xl font-black text-yellow-brand font-heading">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-400 font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRODUCT CATEGORY GRID (8 REQUIRED CATEGORIES) */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
            <span className="text-xs font-black tracking-widest text-safetyOrange-brand uppercase">
              Comprehensive Safety Catalog
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-navy-900 font-heading">
              Certified Road &amp; Railway Safety Categories
            </h2>
            <p className="text-sm sm:text-base text-industrial-muted leading-relaxed">
              Precision fabricated components engineered to Indian Roads Congress (IRC), Ministry of Road Transport &amp; Highways (MoRTH), and RDSO standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/products/${cat.slug}`}
                className="group bg-white rounded-xl overflow-hidden shadow-card hover:shadow-cardHover transition-all duration-300 border border-slate-200/80 flex flex-col hover:-translate-y-1"
              >
                {/* Category Image */}
                <div className="relative h-48 w-full bg-navy-950 overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-navy-900/90 text-yellow-brand text-[11px] font-bold tracking-wider uppercase border border-navy-700">
                    {cat.subcategories.length} Subcategories
                  </span>
                </div>

                {/* Category Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-lg font-black text-navy-900 group-hover:text-yellow-brand transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-industrial-muted line-clamp-2 leading-relaxed">
                      {cat.shortDesc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-navy-800 group-hover:text-safetyOrange-brand">
                    <span>Explore Products</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/products"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-navy-900 hover:bg-navy-850 text-white text-sm font-bold shadow-md transition-colors"
            >
              <span>View All 8 Categories &amp; Technical Subcategories</span>
              <ArrowRight className="ml-2 w-4 h-4 text-yellow-brand" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS (TECHNICAL FOCUS - STRICT ZERO PRICE) */}
      <section className="py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-black tracking-widest text-safetyOrange-brand uppercase">
                High-Volume Infrastructure Deliveries
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-navy-900 font-heading">
                Featured Infrastructure Safety Products
              </h2>
              <p className="text-sm text-industrial-muted">
                Direct factory procurement for EPC contractors, concessionaires, and railway works. Rates provided strictly via formal quotation.
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <Link
                href="/products"
                className="inline-flex items-center text-sm font-bold text-navy-900 hover:text-safetyOrange-brand"
              >
                Browse All Product Families &rarr;
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.slice(0, 6).map((product) => (
              <FeaturedProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE INDKARE & COMPLIANCE SECTION */}
      <section className="py-20 bg-navy-950 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="text-xs font-black tracking-widest text-yellow-brand uppercase">
                Industrial Engineering Precision
              </span>
              <h2 className="text-3xl sm:text-4xl font-black font-heading tracking-tight leading-tight">
                Why Highway Authorities &amp; Railway Contractors Trust Indkare
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                From 8-lane expressway corridors to remote railway level crossings, Indkare delivers unyielding structural containment and optical warning performance built for Indian climate extremes.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start space-x-3.5">
                  <div className="w-8 h-8 rounded-lg bg-navy-800 flex items-center justify-center shrink-0 text-yellow-brand mt-0.5 border border-navy-700">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Full MoRTH &amp; IRC Specification Compliance</h4>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                      Every batch of W-beam barriers and road studs is fabricated to exact IRC:SP:84 and MoRTH Section 811 dimensional tolerances and coating densities.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-8 h-8 rounded-lg bg-navy-800 flex items-center justify-center shrink-0 text-yellow-brand mt-0.5 border border-navy-700">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">NABL Traceable Material Test Certificates (MTC)</h4>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                      Supplied with complete raw material chemical analysis, tensile testing, and zinc coating thickness reports for smooth client inspection audits.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-8 h-8 rounded-lg bg-navy-800 flex items-center justify-center shrink-0 text-yellow-brand mt-0.5 border border-navy-700">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Heavy-Duty Axle Load Testing (&gt; 30 Tonnes)</h4>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                      Aluminium and polycarbonate road studs withstand extreme dynamic wheel impacts from multi-axle freight vehicles without fracturing.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <div className="w-8 h-8 rounded-lg bg-navy-800 flex items-center justify-center shrink-0 text-yellow-brand mt-0.5 border border-navy-700">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Rapid All-India Site Logistics</h4>
                    <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                      Strategically networked freight dispatches ensuring highway contractors avoid idle work-zone penalties.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href="/quality-certifications"
                  className="inline-flex items-center text-sm font-bold text-yellow-brand hover:underline"
                >
                  <span>Review Our Quality Testing Protocols &amp; Certifications</span>
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Visual Facility / Standards Montage */}
            <div className="space-y-4">
              <div className="relative h-80 rounded-2xl overflow-hidden border border-navy-700 shadow-2xl">
                <Image
                  src={IMAGES.about.factory.src}
                  alt={IMAGES.about.factory.alt}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <span className="px-3 py-1 rounded bg-yellow-brand text-navy-950 text-xs font-black uppercase">
                    Precision Manufacturing
                  </span>
                  <h3 className="text-base font-bold text-white mt-1">
                    Continuous Roll Forming &amp; Galvanizing Lines
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-navy-900 border border-navy-800 space-y-1.5">
                  <Award className="w-6 h-6 text-yellow-brand" />
                  <p className="text-sm font-bold text-white">IS 4759 Certified</p>
                  <p className="text-xs text-slate-400">&gt; 550 g/m² Hot-Dip Zinc Coating</p>
                </div>

                <div className="p-5 rounded-xl bg-navy-900 border border-navy-800 space-y-1.5">
                  <ShieldCheck className="w-6 h-6 text-yellow-brand" />
                  <p className="text-sm font-bold text-white">ASTM D4280 &amp; D4956</p>
                  <p className="text-xs text-slate-400">Microprismatic Photometric Specs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES SERVED */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
            <span className="text-xs font-black tracking-widest text-safetyOrange-brand uppercase">
              Target Sectors
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-navy-900 font-heading">
              Industries &amp; Infrastructure Projects We Serve
            </h2>
            <p className="text-sm text-industrial-muted">
              Customized manufacturing and supply packages tailored to the unique regulatory mandates of India&apos;s leading infrastructure domains.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="relative h-28 w-full bg-navy-950">
                <Image
                  src={IMAGES.industries.highways.src}
                  alt={IMAGES.industries.highways.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 20vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5 space-y-2.5 text-center flex flex-col items-center">
                <div className="w-10 h-10 -mt-10 relative z-10 rounded-full bg-navy-900 text-yellow-brand flex items-center justify-center border-2 border-white shadow">
                  <Milestone className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-navy-900">National Highways (NHAI)</h3>
                <p className="text-xs text-industrial-muted leading-relaxed">
                  Crash barriers, road studs, and median delineators for 4/6/8 lane expressways.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="relative h-28 w-full bg-navy-950">
                <Image
                  src={IMAGES.industries.railways.src}
                  alt={IMAGES.industries.railways.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 20vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5 space-y-2.5 text-center flex flex-col items-center">
                <div className="w-10 h-10 -mt-10 relative z-10 rounded-full bg-navy-900 text-yellow-brand flex items-center justify-center border-2 border-white shadow">
                  <Train className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-navy-900">Indian Railways</h3>
                <p className="text-xs text-industrial-muted leading-relaxed">
                  400mm solar red crossing blinkers, level-crossing boards, and ROB safety rails.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="relative h-28 w-full bg-navy-950">
                <Image
                  src={IMAGES.industries.metro.src}
                  alt={IMAGES.industries.metro.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 20vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5 space-y-2.5 text-center flex flex-col items-center">
                <div className="w-10 h-10 -mt-10 relative z-10 rounded-full bg-navy-900 text-yellow-brand flex items-center justify-center border-2 border-white shadow">
                  <Building className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-navy-900">Metro Rail Viaducts</h3>
                <p className="text-xs text-industrial-muted leading-relaxed">
                  High-containment bridge stanchions, spring posts, and station perimeter safety.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="relative h-28 w-full bg-navy-950">
                <Image
                  src={IMAGES.industries.contractors.src}
                  alt={IMAGES.industries.contractors.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 20vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5 space-y-2.5 text-center flex flex-col items-center">
                <div className="w-10 h-10 -mt-10 relative z-10 rounded-full bg-navy-900 text-yellow-brand flex items-center justify-center border-2 border-white shadow">
                  <HardHat className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-navy-900">EPC Road Contractors</h3>
                <p className="text-xs text-industrial-muted leading-relaxed">
                  Bulk package supplies with MTC certificates, BOQ compliance, and site delivery.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
              <div className="relative h-28 w-full bg-navy-950">
                <Image
                  src={IMAGES.industries.smartCities.src}
                  alt={IMAGES.industries.smartCities.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 20vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5 space-y-2.5 text-center flex flex-col items-center">
                <div className="w-10 h-10 -mt-10 relative z-10 rounded-full bg-navy-900 text-yellow-brand flex items-center justify-center border-2 border-white shadow">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold text-navy-900">Smart Cities &amp; Tolls</h3>
                <p className="text-xs text-industrial-muted leading-relaxed">
                  High mast lighting towers, solar street lights, and toll plaza calming equipment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PAN-INDIA LOGISTICS COVERAGE */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-navy-950 rounded-2xl p-8 sm:p-12 text-white border-4 border-yellow-brand flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center space-x-2 text-yellow-brand text-xs font-black uppercase tracking-wider">
                <Truck className="w-4 h-4" />
                <span>Seamless Freight Logistics</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black font-heading">
                Supplying Infrastructure Safety Packages Across All 28 States &amp; UTs
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Whether your project package is located along the Delhi-Mumbai Expressway, the Bengaluru-Mysuru corridor, the Chennai Peripheral Ring Road, or mountain stretches in Himachal &amp; Maharashtra, Indkare ensures timely site dispatches.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  "Hyderabad",
                  "Chennai",
                  "Bangalore",
                  "Mumbai",
                  "Pune",
                  "Delhi NCR",
                  "Kolkata",
                  "Ahmedabad",
                  "Karnataka",
                  "Telangana",
                  "Tamil Nadu",
                  "Maharashtra",
                ].map((city) => (
                  <span
                    key={city}
                    className="px-2.5 py-1 rounded bg-navy-850 text-slate-200 text-xs font-semibold border border-navy-700"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
              <Link
                href="/request-quote"
                className="text-center px-6 py-3.5 rounded-lg bg-yellow-brand hover:bg-yellow-hover text-navy-950 font-black text-sm tracking-wide shadow-md transition-all"
              >
                Request Regional Quotation
              </Link>
              <Link
                href="/contact"
                className="text-center px-6 py-3.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-white font-bold text-sm border border-navy-600 transition-colors"
              >
                Contact Logistics Desk
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS (AEO OPTIMIZED) */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-black tracking-widest text-safetyOrange-brand uppercase">
              Procurement &amp; Technical Queries
            </span>
            <h2 className="text-3xl font-black text-navy-900 font-heading">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-industrial-muted">
              Clear, concise answers to essential technical, testing, and delivery questions.
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <h3 className="text-base font-bold text-navy-900 flex items-start">
                <HelpCircle className="w-5 h-5 text-yellow-brand mr-2 shrink-0 mt-0.5" />
                <span>What certifications do Indkare road safety products possess?</span>
              </h3>
              <p className="text-sm text-industrial-muted pl-7 leading-relaxed">
                Indkare road and railway safety products are engineered in compliance with MoRTH Section 800 and 811 specifications, Indian Roads Congress standards (IRC:SP:84, IRC:79, IRC:93), and RDSO signaling specifications with NABL accredited lab test reports.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <h3 className="text-base font-bold text-navy-900 flex items-start">
                <HelpCircle className="w-5 h-5 text-yellow-brand mr-2 shrink-0 mt-0.5" />
                <span>Why are product prices not displayed on the website?</span>
              </h3>
              <p className="text-sm text-industrial-muted pl-7 leading-relaxed">
                As a dedicated B2B manufacturer and contractor supplier, pricing varies depending on steel raw material indices, zinc coating thickness (550 g/m² vs custom), consignment tonnage, delivery destination, and tender quantities. We provide customized competitive quotations within 24 hours.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <h3 className="text-base font-bold text-navy-900 flex items-start">
                <HelpCircle className="w-5 h-5 text-yellow-brand mr-2 shrink-0 mt-0.5" />
                <span>How can I add multiple items into one quotation?</span>
              </h3>
              <p className="text-sm text-industrial-muted pl-7 leading-relaxed">
                Click &quot;Add to RFQ Basket&quot; on any product card or specification page. You can adjust quantities and units (Metres, Nos, Sets) inside the slide-in drawer and submit a single combined enquiry to receive a complete consolidated commercial bid.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <h3 className="text-base font-bold text-navy-900 flex items-start">
                <HelpCircle className="w-5 h-5 text-yellow-brand mr-2 shrink-0 mt-0.5" />
                <span>What is the minimum order quantity (MOQ) for crash barriers and road studs?</span>
              </h3>
              <p className="text-sm text-industrial-muted pl-7 leading-relaxed">
                We cater specifically to project-scale infrastructure requirements. Standard MOQs are typically 200 metres for crash barriers and 100 units for solar road studs; however, trial orders for specific blackspot tenders can be accommodated upon technical review.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL ENQUIRY CTA SECTION */}
      <section className="py-20 bg-navy-900 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs font-black tracking-widest text-yellow-brand uppercase">
            Fast-Track B2B Sales Desk
          </span>
          <h2 className="text-3xl sm:text-5xl font-black font-heading tracking-tight">
            Ready to Secure Your Highway or Railway Project?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Submit your Bill-of-Quantities (BOQ) or tender schedule today. Our technical estimation engineers will prepare your technical compliance sheet and dispatch quotation within 24 business hours.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/request-quote"
              className="w-full sm:w-auto px-8 py-4 rounded-lg bg-yellow-brand hover:bg-yellow-hover text-navy-950 font-black text-base shadow-xl transition-all"
            >
              Request Formal Tender Quotation
            </Link>
            <a
              href={`https://wa.me/${SITE_CONFIG.contact.whatsappRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-7 py-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base flex items-center justify-center space-x-2 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Connect on WhatsApp</span>
            </a>
          </div>

          <p className="text-xs text-slate-400 pt-2">
            Call Sales Hotline directly:{" "}
            <a
              href={`tel:${SITE_CONFIG.contact.primaryPhoneRaw}`}
              className="text-yellow-brand font-bold underline"
            >
              {SITE_CONFIG.contact.primaryPhone}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
