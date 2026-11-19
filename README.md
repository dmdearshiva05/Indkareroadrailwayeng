# Indkare Road & Railway Safety Eng 🛣️🚆
### High-Performance Industrial B2B Road & Railway Infrastructure Safety Platform

A production-ready, industrial B2B catalogue and lead-generation platform built for **Indkare Road & Railway Safety Eng**, manufacturer and all-India supplier of certified road and railway safety systems.

---

## 🎯 Primary Strategic Objective
Generate high-intent B2B enquiries, contractor tender requisitions, and Bill-of-Quantities (BOQ) quotation requests across India.

### ⚠️ Strict Commercial Architecture Rule: ABSOLUTE ZERO PRICING
In accordance with infrastructure manufacturing standards, **no prices, starting prices, estimated ranges, or checkout carts are displayed anywhere**. All products provide comprehensive technical specifications, standards compliance sheets (MoRTH, IRC, RDSO), and immediate **"Request a Quote"** and **"WhatsApp Quotation"** pathways.

---

## 🛠️ Technology Stack
- **Framework:** Next.js 14+ (App Router with SSR and Static Generation)
- **Language:** TypeScript 5.6 (Strict Mode)
- **Styling:** Tailwind CSS with custom industrial color grading:
  - Deep Navy (`#0C1928`)
  - Safety Yellow (`#F5C400`)
  - Safety Orange (`#E87524`)
  - Industrial Slate (`#F1F5F9`)
- **Database & Auth:** Supabase PostgreSQL with Row-Level Security (RLS)
- **Icons:** Lucide React
- **Validation:** Zod + React Hook Form with Indian 10-digit mobile validation
- **Communication:** WhatsApp Cloud API + direct `https://wa.me/` fallback links
- **SEO/AEO/GEO:** JSON-LD Schema (`Organization`, `LocalBusiness`, `Product` [No Price], `FAQPage`, `BreadcrumbList`), `llms.txt`, XML sitemaps.

---

## 📁 Key File Structure
```
src/
├── app/
│   ├── page.tsx                                  # Homepage (Hero, 8 Categories, Featured Specs, FAQs)
│   ├── products/
│   │   ├── page.tsx                              # Master Products Hub
│   │   ├── [category]/page.tsx                   # Category Landing & Subcategories
│   │   ├── [category]/[subcategory]/page.tsx     # Subcategory Product Model List
│   │   └── [category]/[subcategory]/[product]/   # Product Detail Page (Gallery, Specs Table, FAQs)
│   ├── about/page.tsx                            # Company Overview & Facility
│   ├── quality-certifications/page.tsx           # MoRTH, IRC, RDSO Standards & Testing
│   ├── projects/page.tsx                         # Infrastructure Applications Gallery
│   ├── industries/page.tsx                       # Highways, Railways, Metro, Contractors
│   ├── blog/                                     # Technical Guides & Articles
│   ├── faq/page.tsx                              # Technical & Commercial Procurement FAQs
│   ├── contact/page.tsx                          # Sales Desk, Address Placeholder & Form
│   ├── request-quote/page.tsx                    # Direct Tender BOQ Requisition Form
│   ├── rfq-basket/page.tsx                       # Multi-Product Quotation Builder
│   ├── road-safety-products-in-[city]/           # 12 Localized City Infrastructure Pages
│   ├── admin/page.tsx                            # Secured Lead Management & CSV Export
│   ├── sitemap.ts                                # Dynamic XML Sitemap
│   ├── sitemap-images.xml/route.ts               # Google Image Sitemap XML
│   ├── api/enquiry/route.ts                      # Secure B2B Enquiry Server Action
│   └── api/admin/enquiries/route.ts              # Admin Lead Pipeline API
├── components/
│   ├── layout/Header.tsx                         # Sticky Header with Mega-Menu & RFQ Counter
│   ├── layout/Footer.tsx                         # Industrial Footer with Standards & City Links
│   ├── layout/FloatingContact.tsx                # Floating Call, WhatsApp & Sticky Mobile Bar
│   ├── enquiry/RfqBasketDrawer.tsx               # Slide-In Quotation Drawer
│   ├── enquiry/ContactEnquiryForm.tsx            # Multi-Product Validated Requisition Form
│   ├── products/ProductGallery.tsx               # Multi-Angle Product Gallery
│   ├── products/FeaturedProductCard.tsx          # Zero-Price Technical Product Card
│   └── cities/CityLandingTemplate.tsx            # High-Conversion City SEO Template
├── config/
│   ├── site.ts                                   # Verified Numbers, Navigation & Placeholders
│   └── images.ts                                 # Centralized Image Asset Map
├── data/
│   ├── categories.ts                             # 8 Categories, Subcategories & 16 Products
│   └── cities.ts                                 # 12 Detailed Regional Infrastructure Datasets
├── lib/
│   ├── validation/enquiry.ts                     # Zod Validation & Indian Phone Regex
│   └── supabaseClient.ts                         # Supabase Integration Client
supabase/
├── migrations/001_indkare_schema.sql             # PostgreSQL Schema with RLS
└── seed.sql                                      # Initial Seed Data (No Prices)
public/
├── images/                                       # Optimized Image Asset Library
├── robots.txt                                    # Search & AI Bot Crawl Policies
└── llms.txt                                      # Plaintext LLM & Answer Engine Specification
```

---

## 🚦 Getting Started

### 1. Installation
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local` and insert your credentials:
```bash
cp .env.example .env.local
```

### 3. Run Locally in Development Mode
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
npm run start
```

---

## 📊 Admin Lead Portal
Access the private admin dashboard at:
`/admin`
- View live and demo enquiry volume
- Filter by status (`new`, `contacted`, `quoted`, `closed`)
- Filter by delivery destination city
- Search by contractor name, phone, or quotation ID
- Update enquiry lifecycle status
- One-click CSV export for ERP/CRM import

---

## 🛡️ License & Commercial Notice
Proprietary infrastructure software built for **Indkare Road & Railway Safety Eng**. All specifications engineered to MoRTH Section 811 & IRC:SP:84 guidelines.
