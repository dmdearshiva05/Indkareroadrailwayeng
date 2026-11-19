"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  ChevronDown,
  FileText,
  ShieldCheck,
  Building2,
  HardHat,
  Search,
  ShoppingCart,
  ExternalLink,
} from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { CATEGORIES } from "@/data/categories";
import { useRfqBasket } from "@/context/RfqBasketContext";

export default function Header() {
  const pathname = usePathname();
  const { totalItemsCount, setIsDrawerOpen } = useRfqBasket();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [mobileExpandedCat, setMobileExpandedCat] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMegaMenuOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Top Industrial Notification & Contact Bar */}
      <div className="bg-navy-950 text-slate-300 text-xs border-b border-navy-800 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center text-yellow-brand font-medium">
              <ShieldCheck className="w-3.5 h-3.5 mr-1.5" />
              MoRTH, IRC &amp; RDSO Certified Highway &amp; Railway Safety Products
            </span>
            <span className="text-slate-400 hidden lg:inline">
              All-India Factory Direct Dispatches
            </span>
          </div>
          <div className="flex items-center space-x-6">
            <a
              href={`tel:${SITE_CONFIG.contact.primaryPhoneRaw}`}
              className="flex items-center hover:text-yellow-brand transition-colors"
            >
              <Phone className="w-3.5 h-3.5 mr-1.5 text-yellow-brand" />
              <span>Sales: {SITE_CONFIG.contact.primaryPhone}</span>
            </a>
            <a
              href={`https://wa.me/${SITE_CONFIG.contact.whatsappRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center hover:text-emerald-400 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
              <span>WhatsApp Support</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-navy-900/95 backdrop-blur-md shadow-lg border-b border-navy-800"
            : "bg-navy-900 border-b border-navy-800/80"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3 shrink-0 py-2">
              <div className="relative w-48 sm:w-56 h-12">
                <Image
                  src="/images/logo-white.svg"
                  alt={SITE_CONFIG.name}
                  fill
                  priority
                  className="object-contain object-left"
                />
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              <Link
                href="/"
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  pathname === "/"
                    ? "text-yellow-brand"
                    : "text-slate-200 hover:text-yellow-brand hover:bg-navy-800/50"
                }`}
              >
                Home
              </Link>

              <Link
                href="/about"
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  pathname === "/about"
                    ? "text-yellow-brand"
                    : "text-slate-200 hover:text-yellow-brand hover:bg-navy-800/50"
                }`}
              >
                About Us
              </Link>

              {/* Products Mega-Menu Dropdown Trigger */}
              <div
                className="relative"
                onMouseEnter={() => setIsMegaMenuOpen(true)}
                onMouseLeave={() => setIsMegaMenuOpen(false)}
              >
                <Link
                  href="/products"
                  className={`px-3 py-2 rounded-md text-sm font-semibold inline-flex items-center transition-colors ${
                    pathname.startsWith("/products")
                      ? "text-yellow-brand"
                      : "text-slate-200 hover:text-yellow-brand hover:bg-navy-800/50"
                  }`}
                >
                  <span>Products</span>
                  <ChevronDown
                    className={`ml-1.5 w-4 h-4 transition-transform duration-200 ${
                      isMegaMenuOpen ? "rotate-180 text-yellow-brand" : ""
                    }`}
                  />
                </Link>

                {/* Mega-Menu Panel */}
                {isMegaMenuOpen && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-[850px] bg-navy-950 border border-navy-700/80 rounded-xl shadow-2xl p-6 grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-150">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/products/${cat.slug}`}
                        className="group flex items-start space-x-3 p-3 rounded-lg hover:bg-navy-850 transition-colors border border-transparent hover:border-navy-700"
                      >
                        <div className="w-10 h-10 rounded-lg bg-navy-800 flex items-center justify-center shrink-0 text-yellow-brand group-hover:scale-105 transition-transform border border-navy-700">
                          <HardHat className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-100 group-hover:text-yellow-brand transition-colors">
                            {cat.name}
                          </p>
                          <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                            {cat.shortDesc}
                          </p>
                        </div>
                      </Link>
                    ))}
                    <div className="col-span-2 pt-3 border-t border-navy-800 flex justify-between items-center text-xs text-slate-400">
                      <span>Certified to MoRTH Section 811 &amp; IRC:SP:84 Standards</span>
                      <Link
                        href="/products"
                        className="text-yellow-brand font-semibold hover:underline flex items-center"
                      >
                        View Master Product Catalogue &rarr;
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/industries"
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  pathname.startsWith("/industries")
                    ? "text-yellow-brand"
                    : "text-slate-200 hover:text-yellow-brand hover:bg-navy-800/50"
                }`}
              >
                Industries
              </Link>

              <Link
                href="/projects"
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  pathname === "/projects"
                    ? "text-yellow-brand"
                    : "text-slate-200 hover:text-yellow-brand hover:bg-navy-800/50"
                }`}
              >
                Projects
              </Link>

              <Link
                href="/quality-certifications"
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  pathname === "/quality-certifications"
                    ? "text-yellow-brand"
                    : "text-slate-200 hover:text-yellow-brand hover:bg-navy-800/50"
                }`}
              >
                Standards
              </Link>

              <Link
                href="/blog"
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  pathname.startsWith("/blog")
                    ? "text-yellow-brand"
                    : "text-slate-200 hover:text-yellow-brand hover:bg-navy-800/50"
                }`}
              >
                Resources
              </Link>

              <Link
                href="/contact"
                className={`px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                  pathname === "/contact"
                    ? "text-yellow-brand"
                    : "text-slate-200 hover:text-yellow-brand hover:bg-navy-800/50"
                }`}
              >
                Contact
              </Link>
            </nav>

            {/* Desktop Action Buttons & RFQ Basket */}
            <div className="hidden sm:flex items-center space-x-3">
              {/* RFQ Basket Counter Button */}
              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                className="relative p-2.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-slate-200 transition-colors border border-navy-700"
                title="View Quotation Basket"
                aria-label="View Quotation Basket"
              >
                <ShoppingCart className="w-5 h-5 text-yellow-brand" />
                {totalItemsCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-safetyOrange-brand text-white text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-pulse">
                    {totalItemsCount}
                  </span>
                )}
              </button>

              <Link
                href="/request-quote"
                className="px-5 py-2.5 rounded-lg bg-yellow-brand hover:bg-yellow-hover text-navy-950 font-bold text-sm tracking-wide shadow-md transition-all hover:shadow-yellowGlow"
              >
                Get Best Quote
              </Link>
            </div>

            {/* Mobile Controls (Basket + Hamburger) */}
            <div className="flex sm:hidden items-center space-x-2">
              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                className="relative p-2 rounded-lg bg-navy-800 text-slate-200"
                aria-label="View Quotation Basket"
              >
                <ShoppingCart className="w-5 h-5 text-yellow-brand" />
                {totalItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-safetyOrange-brand text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                    {totalItemsCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 rounded-lg text-slate-300 hover:text-white bg-navy-800 focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6 text-yellow-brand" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slide-in Drawer Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-navy-950 border-b border-navy-800 px-4 pt-3 pb-6 max-h-[85vh] overflow-y-auto">
            <div className="space-y-1">
              <Link
                href="/"
                className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-100 hover:bg-navy-850"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-100 hover:bg-navy-850"
              >
                About Us
              </Link>

              {/* Mobile Products Accordion */}
              <div className="border-y border-navy-800/60 py-1">
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpandedCat(
                      mobileExpandedCat === "all" ? null : "all"
                    )
                  }
                  className="w-full flex justify-between items-center px-3 py-2.5 text-base font-semibold text-yellow-brand"
                >
                  <span>Product Categories (8)</span>
                  <ChevronDown
                    className={`w-5 h-5 transition-transform ${
                      mobileExpandedCat === "all" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {mobileExpandedCat === "all" && (
                  <div className="pl-4 pr-2 py-2 space-y-1.5 bg-navy-900 rounded-lg">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/products/${cat.slug}`}
                        className="block px-3 py-2 text-sm text-slate-300 hover:text-yellow-brand hover:bg-navy-800 rounded-md"
                      >
                        {cat.name}
                      </Link>
                    ))}
                    <Link
                      href="/products"
                      className="block px-3 py-2 text-sm font-bold text-yellow-brand underline"
                    >
                      View All Products &rarr;
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/industries"
                className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-100 hover:bg-navy-850"
              >
                Industries Served
              </Link>
              <Link
                href="/projects"
                className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-100 hover:bg-navy-850"
              >
                Projects Gallery
              </Link>
              <Link
                href="/quality-certifications"
                className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-100 hover:bg-navy-850"
              >
                Quality &amp; Certifications
              </Link>
              <Link
                href="/blog"
                className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-100 hover:bg-navy-850"
              >
                Technical Resources &amp; Articles
              </Link>
              <Link
                href="/contact"
                className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-100 hover:bg-navy-850"
              >
                Contact Us
              </Link>
            </div>

            {/* Mobile Contact Quick Actions */}
            <div className="mt-5 pt-4 border-t border-navy-800 space-y-3">
              <a
                href={`tel:${SITE_CONFIG.contact.primaryPhoneRaw}`}
                className="flex items-center justify-center space-x-2 w-full py-3 rounded-lg bg-navy-800 text-slate-100 font-bold text-sm"
              >
                <Phone className="w-4 h-4 text-yellow-brand" />
                <span>Call Sales: {SITE_CONFIG.contact.primaryPhone}</span>
              </a>
              <Link
                href="/request-quote"
                className="block text-center w-full py-3 rounded-lg bg-yellow-brand text-navy-950 font-bold text-sm tracking-wide"
              >
                Request Quotation Now
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
