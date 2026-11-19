import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Award,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { CATEGORIES } from "@/data/categories";
import { CITIES_DATA } from "@/data/cities";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-300 border-t-4 border-yellow-brand">
      {/* Top Value Assurance Banner */}
      <div className="bg-navy-900 border-b border-navy-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-lg bg-navy-800 flex items-center justify-center shrink-0 text-yellow-brand border border-navy-700">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">MoRTH &amp; IRC Certified</h4>
                <p className="text-xs text-slate-400">Strict standard compliance</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-lg bg-navy-800 flex items-center justify-center shrink-0 text-yellow-brand border border-navy-700">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Direct Factory Dispatch</h4>
                <p className="text-xs text-slate-400">Tender &amp; project bulk supplies</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-lg bg-navy-800 flex items-center justify-center shrink-0 text-yellow-brand border border-navy-700">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Pan-India Delivery</h4>
                <p className="text-xs text-slate-400">Serving all 28 States &amp; UTs</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-lg bg-navy-800 flex items-center justify-center shrink-0 text-emerald-400 border border-navy-700">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Fast B2B Turnaround</h4>
                <p className="text-xs text-slate-400">Quotations within 24 hours</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Company Profile */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-block">
              <div className="relative w-60 h-14">
                <Image
                  src="/images/logo-white.svg"
                  alt={SITE_CONFIG.name}
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              {SITE_CONFIG.description}
            </p>
            <div className="pt-2 text-xs text-slate-400 space-y-1">
              <p>
                <strong className="text-slate-200">GSTIN:</strong> {SITE_CONFIG.contact.gstin}
              </p>
              <p>
                <strong className="text-slate-200">MSME Reg:</strong> {SITE_CONFIG.contact.msmeReg}
              </p>
            </div>
          </div>

          {/* Column 2: Product Categories */}
          <div>
            <h3 className="text-sm font-black text-white tracking-wider uppercase mb-4 text-yellow-brand">
              Product Categories
            </h3>
            <ul className="space-y-2 text-sm">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products/${cat.slug}`}
                    className="hover:text-yellow-brand transition-colors text-slate-300"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="text-yellow-brand font-semibold hover:underline"
                >
                  All Safety Categories &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Regional Hubs (Local SEO) */}
          <div>
            <h3 className="text-sm font-black text-white tracking-wider uppercase mb-4 text-yellow-brand">
              Regional Supply Hubs
            </h3>
            <ul className="space-y-2 text-sm">
              {CITIES_DATA.slice(0, 6).map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/road-safety-products-in-${city.slug}`}
                    className="hover:text-yellow-brand transition-colors text-slate-300"
                  >
                    Supply in {city.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/industries"
                  className="text-yellow-brand font-semibold hover:underline"
                >
                  View All Coverage &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & B2B Desk */}
          <div>
            <h3 className="text-sm font-black text-white tracking-wider uppercase mb-4 text-yellow-brand">
              B2B Sales Desk
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={`tel:${SITE_CONFIG.contact.primaryPhoneRaw}`}
                className="flex items-start space-x-2.5 hover:text-yellow-brand transition-colors"
              >
                <Phone className="w-4 h-4 text-yellow-brand shrink-0 mt-1" />
                <span>{SITE_CONFIG.contact.primaryPhone}</span>
              </a>

              <a
                href={`https://wa.me/${SITE_CONFIG.contact.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start space-x-2.5 hover:text-emerald-400 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <span>WhatsApp: {SITE_CONFIG.contact.whatsapp}</span>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="flex items-start space-x-2.5 hover:text-yellow-brand transition-colors"
              >
                <Mail className="w-4 h-4 text-yellow-brand shrink-0 mt-1" />
                <span className="break-all">{SITE_CONFIG.contact.email}</span>
              </a>

              <div className="flex items-start space-x-2.5 text-xs text-slate-400">
                <MapPin className="w-4 h-4 text-safetyOrange-brand shrink-0 mt-0.5" />
                <span>
                  {SITE_CONFIG.contact.address.line1},{" "}
                  {SITE_CONFIG.contact.address.city},{" "}
                  {SITE_CONFIG.contact.address.state} -{" "}
                  {SITE_CONFIG.contact.address.pincode}
                </span>
              </div>

              <div className="flex items-start space-x-2.5 text-xs text-slate-400">
                <Clock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.operatingHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Standards & Regulatory Notice */}
        <div className="mt-12 pt-8 border-t border-navy-800 text-xs text-slate-400 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>
            Governed by IRC:SP:84, MoRTH Section 800 &amp; 811, and RDSO Specifications. Product rates provided exclusively via official B2B tender quotations.
          </p>
          <div className="flex space-x-6">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link href="/admin" className="hover:text-yellow-brand">
              Admin Portal
            </Link>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-6 pt-4 border-t border-navy-900 text-center text-xs text-slate-500">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved. Designed for Indian National Highway &amp; Railway Infrastructure Excellence.
          </p>
        </div>
      </div>
    </footer>
  );
}
