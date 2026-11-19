import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ShieldCheck,
  Truck,
  MapPin,
  Train,
  Milestone,
  HelpCircle,
  ArrowRight,
  Phone,
  MessageCircle,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { CITIES_DATA } from "@/data/cities";
import { PRODUCTS } from "@/data/categories";
import FeaturedProductCard from "@/components/products/FeaturedProductCard";
import ContactEnquiryForm from "@/components/enquiry/ContactEnquiryForm";

interface CityLandingTemplateProps {
  citySlug: string;
}

export default function CityLandingTemplate({ citySlug }: CityLandingTemplateProps) {
  const city = CITIES_DATA.find((c) => c.slug === citySlug);
  if (!city) {
    notFound();
  }

  // Recommended products for this city
  const cityProducts = PRODUCTS.filter((p) =>
    city.recommendedProducts.includes(p.slug)
  );

  const cityFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: city.localFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `${SITE_CONFIG.name} - ${city.name} Supply Desk`,
    description: city.heroTagline,
    url: `${SITE_CONFIG.url}/road-safety-products-in-${city.slug}`,
    telephone: SITE_CONFIG.contact.primaryPhoneRaw,
    address: {
      "@type": "PostalAddress",
      addressLocality: city.name,
      addressRegion: city.state,
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "AdministrativeArea",
      name: city.name,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cityFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      <div className="bg-slate-50 min-h-screen">
        {/* City Hero Header */}
        <div className="bg-navy-950 text-white py-14 lg:py-20 border-b-4 border-yellow-brand relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 relative z-10">
            <div className="flex items-center space-x-2 text-xs font-bold text-yellow-brand uppercase tracking-wider">
              <Link href="/" className="hover:underline">Home</Link>
              <span>/</span>
              <span className="text-slate-300">Regional Hubs</span>
              <span>/</span>
              <span className="text-yellow-brand">{city.name}</span>
            </div>

            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-navy-850 text-xs font-bold text-yellow-brand border border-navy-700">
              <MapPin className="w-3.5 h-3.5 text-safetyOrange-brand" />
              <span>Direct Factory Freight to {city.name}, {city.state}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight max-w-4xl">
              {city.heroTagline}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
              Certified manufacturer supplying MoRTH Section 811 crash barriers, IRC:SP:84 solar road studs, and RDSO level crossing blinkers directly to EPC contractors across {city.name} and surrounding infrastructure corridors.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 text-xs text-slate-300">
              <span className="flex items-center text-yellow-brand font-semibold">
                <Truck className="w-4 h-4 mr-1.5" />
                Scheduled Road Logistics Dispatch
              </span>
              <span className="flex items-center">
                <ShieldCheck className="w-4 h-4 text-emerald-400 mr-1.5" />
                Complete NABL Mill Test Certificates
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
          {/* Section 1: Local Infrastructure Context */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-black uppercase text-safetyOrange-brand tracking-wider">
                Regional Highway &amp; Urban Transit Demands
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-navy-900 font-heading">
                Infrastructure Road Safety Requirements in {city.name}
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                {city.localInfrastructureContext}
              </p>

              <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-sm space-y-2">
                <h3 className="text-xs font-black uppercase text-navy-900 tracking-wider">
                  Key Arterial Corridors &amp; Expressways in {city.name}:
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 pt-1">
                  {city.highwaysAndCorridors.map((hwy, idx) => (
                    <li key={idx} className="flex items-center space-x-2">
                      <Milestone className="w-3.5 h-3.5 text-yellow-brand shrink-0" />
                      <span>{hwy}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-slate-100 border border-slate-200 space-y-2 text-xs text-slate-700">
                <div className="flex items-center space-x-2 text-navy-900 font-bold">
                  <Train className="w-4 h-4 text-safetyOrange-brand" />
                  <span>Railway &amp; Metro Transit Context:</span>
                </div>
                <p className="leading-relaxed">
                  {city.railAndMetroContext}
                </p>
              </div>
            </div>

            {/* City Regional Image & Dispatch Notes */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden border border-slate-200 shadow-lg bg-navy-950">
                <Image
                  src={`/images/cities/${city.slug}.webp`}
                  alt={`Highway infrastructure safety equipment supply in ${city.name}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs font-bold text-yellow-brand uppercase">
                    Supply Corridor
                  </p>
                  <p className="text-sm font-semibold">
                    {city.name} Infrastructure Network
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 space-y-1">
                <p className="font-bold text-navy-900">Direct Logistics Dispatch:</p>
                <p>{city.supplyAndLogisticsOverview}</p>
              </div>
            </div>
          </div>

          {/* Section 2: Priority Products for this Region */}
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-3 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="text-xs font-black uppercase text-safetyOrange-brand tracking-wider">
                  Contractor Procurement
                </span>
                <h2 className="text-2xl font-black text-navy-900 font-heading">
                  High-Demand Safety Equipment for {city.name} Projects
                </h2>
              </div>
              <Link
                href="/products"
                className="text-xs font-bold text-navy-900 hover:text-safetyOrange-brand"
              >
                View Full Catalogue &rarr;
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {cityProducts.map((prod) => (
                <FeaturedProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>

          {/* Section 3: Localized FAQs */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-black uppercase text-safetyOrange-brand tracking-wider">
                Regional Procurement FAQs
              </span>
              <h2 className="text-2xl font-black text-navy-900 font-heading">
                Frequently Asked Questions — {city.name} Deliveries
              </h2>
            </div>

            <div className="space-y-4 pt-2">
              {city.localFaqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                >
                  <h3 className="text-sm font-bold text-navy-900 flex items-start">
                    <HelpCircle className="w-4 h-4 text-yellow-brand mr-2 shrink-0 mt-0.5" />
                    <span>{faq.question}</span>
                  </h3>
                  <p className="text-xs text-industrial-muted pl-6 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Fast Quotation Submission for this City */}
          <div className="bg-navy-900 p-8 sm:p-10 rounded-2xl text-white border-2 border-yellow-brand space-y-6">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-black uppercase text-yellow-brand tracking-wider">
                Local EPC &amp; Tender Inquiries
              </span>
              <h2 className="text-2xl sm:text-3xl font-black font-heading">
                Request a Formal Tender Quotation for {city.name} Delivery
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                Submit your required product quantities for projects in {city.name} or {city.state}. Full commercial proposal and test certificates sent within 24 hours.
              </p>
            </div>

            <ContactEnquiryForm preselectedProduct={cityProducts[0]?.name} />
          </div>
        </div>
      </div>
    </>
  );
}
