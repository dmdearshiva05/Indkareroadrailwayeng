-- ========================================================================
-- INDKARE ROAD & RAILWAY SAFETY ENG - MASTER DATABASE SCHEMA
-- Complies with: Strict Zero-Pricing Rule, B2B RFQ Workflow, Admin RLS
-- ========================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    short_desc TEXT,
    full_desc TEXT,
    image_url VARCHAR(500),
    icon_name VARCHAR(100) DEFAULT 'Shield',
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. SUBCATEGORIES TABLE
CREATE TABLE IF NOT EXISTS public.subcategories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID NOT NULL REFERENCES public.categories(id) ON DELETE CASCADE,
    slug VARCHAR(100) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    image_url VARCHAR(500),
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. PRODUCTS TABLE (STRICTLY NO PRICING COLUMNS)
CREATE TABLE IF NOT EXISTS public.products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    subcategory_id UUID REFERENCES public.subcategories(id) ON DELETE SET NULL,
    category_slug VARCHAR(100) NOT NULL,
    subcategory_slug VARCHAR(100) NOT NULL,
    slug VARCHAR(150) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    short_desc TEXT,
    detailed_desc TEXT,
    standards_compliance TEXT[], -- e.g. ['IRC:SP:84', 'MoRTH 811']
    applications TEXT[],
    materials TEXT[],
    is_featured BOOLEAN DEFAULT false,
    is_active BOOLEAN DEFAULT true,
    datasheet_url VARCHAR(500),
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. PRODUCT IMAGES TABLE
CREATE TABLE IF NOT EXISTS public.product_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    image_type VARCHAR(50) NOT NULL, -- 'main', 'closeup', 'installed', 'packaging'
    image_url VARCHAR(500) NOT NULL,
    alt_text VARCHAR(255),
    display_order INT DEFAULT 0
);

-- 5. PRODUCT SPECIFICATIONS TABLE (KEY-VALUE TECHNICAL ATTRIBUTES ONLY)
CREATE TABLE IF NOT EXISTS public.product_specifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    spec_key VARCHAR(150) NOT NULL,
    spec_value TEXT NOT NULL,
    display_order INT DEFAULT 0
);

-- 6. PRODUCT FAQS TABLE (AEO & SNIPPET ANSWER SUPPORT)
CREATE TABLE IF NOT EXISTS public.product_faqs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
    category_id UUID REFERENCES public.categories(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    display_order INT DEFAULT 0
);

-- 7. ENQUIRIES TABLE (B2B RFQS)
CREATE TABLE IF NOT EXISTS public.enquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    enquiry_number VARCHAR(50) UNIQUE NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    phone VARCHAR(30) NOT NULL,
    email VARCHAR(150) NOT NULL,
    company_name VARCHAR(200) NOT NULL,
    delivery_city VARCHAR(100) NOT NULL,
    state VARCHAR(100) NOT NULL,
    pin_code VARCHAR(20),
    message TEXT,
    source_page VARCHAR(255),
    status VARCHAR(50) DEFAULT 'new', -- 'new', 'contacted', 'quoted', 'closed'
    admin_notes TEXT,
    ip_address VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. ENQUIRY PRODUCTS TABLE (LINE ITEMS IN RFQ BASKET)
CREATE TABLE IF NOT EXISTS public.enquiry_products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    enquiry_id UUID NOT NULL REFERENCES public.enquiries(id) ON DELETE CASCADE,
    product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
    product_name VARCHAR(255) NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    unit VARCHAR(50) NOT NULL DEFAULT 'Nos'
);

-- 9. ADMIN PROFILES TABLE
CREATE TABLE IF NOT EXISTS public.admin_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name VARCHAR(150),
    role VARCHAR(50) DEFAULT 'admin', -- 'admin', 'sales_manager'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 10. TESTIMONIALS TABLE (VERIFIED ONLY - NO FAKE REVIEWS)
CREATE TABLE IF NOT EXISTS public.testimonials (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    client_name VARCHAR(150) NOT NULL,
    company_name VARCHAR(200) NOT NULL,
    designation VARCHAR(150),
    review_text TEXT NOT NULL,
    project_reference VARCHAR(255),
    is_verified BOOLEAN DEFAULT false, -- Must be explicitly verified before display
    display_order INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 11. PROJECTS TABLE (INFRASTRUCTURE SHOWCASE)
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(150) UNIQUE NOT NULL,
    location VARCHAR(150) NOT NULL,
    client_type VARCHAR(100), -- 'NHAI Contractor', 'Railways', 'Metro', 'State Highway'
    scope_description TEXT,
    products_supplied TEXT[],
    image_url VARCHAR(500),
    is_featured BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 12. BLOG POSTS TABLE
CREATE TABLE IF NOT EXISTS public.blog_posts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug VARCHAR(200) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    meta_description TEXT,
    content TEXT NOT NULL,
    cover_image VARCHAR(500),
    reading_time VARCHAR(20) DEFAULT '5 min read',
    published_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 13. CITY PAGES TABLE (LOCAL INFRASTRUCTURE SEO)
CREATE TABLE IF NOT EXISTS public.city_pages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    city_slug VARCHAR(100) UNIQUE NOT NULL,
    city_name VARCHAR(100) NOT NULL,
    state_name VARCHAR(100) NOT NULL,
    hero_title TEXT NOT NULL,
    infrastructure_overview TEXT NOT NULL,
    rail_metro_context TEXT,
    recommended_products TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ========================================================================
-- INDEXES FOR MAXIMUM QUERY PERFORMANCE
-- ========================================================================
CREATE INDEX IF NOT EXISTS idx_products_category ON public.products(category_slug);
CREATE INDEX IF NOT EXISTS idx_products_subcategory ON public.products(subcategory_slug);
CREATE INDEX IF NOT EXISTS idx_products_featured ON public.products(is_featured) WHERE is_active = true;
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON public.enquiries(status);
CREATE INDEX IF NOT EXISTS idx_enquiries_created ON public.enquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enquiry_products_enquiry ON public.enquiry_products(enquiry_id);

-- ========================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ========================================================================
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subcategories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_specifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiry_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.city_pages ENABLE ROW LEVEL SECURITY;

-- Public can read active catalogue items
CREATE POLICY "Public Read Categories" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Public Read Subcategories" ON public.subcategories FOR SELECT USING (true);
CREATE POLICY "Public Read Products" ON public.products FOR SELECT USING (is_active = true);
CREATE POLICY "Public Read Product Images" ON public.product_images FOR SELECT USING (true);
CREATE POLICY "Public Read Product Specifications" ON public.product_specifications FOR SELECT USING (true);
CREATE POLICY "Public Read Product FAQs" ON public.product_faqs FOR SELECT USING (true);
CREATE POLICY "Public Read Verified Testimonials" ON public.testimonials FOR SELECT USING (is_verified = true);
CREATE POLICY "Public Read Projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Public Read Blog Posts" ON public.blog_posts FOR SELECT USING (true);
CREATE POLICY "Public Read City Pages" ON public.city_pages FOR SELECT USING (true);

-- Public can insert new enquiries (B2B Lead Generation)
CREATE POLICY "Public Insert Enquiries" ON public.enquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "Public Insert Enquiry Products" ON public.enquiry_products FOR INSERT WITH CHECK (true);

-- Authenticated Admins have full access
CREATE POLICY "Admin Full Enquiries" ON public.enquiries FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin Full Enquiry Products" ON public.enquiry_products FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin Full Catalogue" ON public.products FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin Full Testimonials" ON public.testimonials FOR ALL TO authenticated USING (true);
