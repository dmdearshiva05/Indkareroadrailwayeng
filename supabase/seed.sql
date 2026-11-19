-- ========================================================================
-- INDKARE ROAD & RAILWAY SAFETY ENG - SEED DATA SCRIPT
-- STRICT ADHERENCE: Technical Specifications Only. ZERO PRICES.
-- ========================================================================

-- Insert Categories
INSERT INTO public.categories (slug, name, short_desc, full_desc, image_url, icon_name, display_order)
VALUES 
('road-studs', 'Road Studs', 'High-luminance solar & retroreflective raised pavement markers engineered for highways and expressways.', 'Precision-engineered raised pavement markers compliant with IRC:SP:84 and ASTM D4280.', '/images/categories/road-studs.webp', 'ShieldAlert', 1),
('median-markers', 'Median Markers', 'High-impact UV-stabilized median delineators and prism markers for concrete crash barriers and kerbs.', 'Engineered to eliminate median collision accidents along National and State Highways.', '/images/categories/median-markers.webp', 'Maximize2', 2),
('high-mast-lights', 'High Mast Lights', 'Deep-galvanized polygonal high mast towers (12m to 30m) with motorized winch raising/lowering mechanisms.', 'Heavy-duty octagonal and polygonal continuous-taper high mast lighting towers designed to withstand wind pressures up to 180 km/h.', '/images/categories/high-mast-lights.webp', 'SunMedium', 3),
('metal-beam-crash-barriers', 'Metal Beam Crash Barriers', 'MoRTH Section 811 compliant hot-dip galvanized W-Beam and Thrie-Beam highway crash barriers.', 'Cold-roll-formed steel metal beam crash barriers engineered to safely absorb kinetic energy and redirect errant vehicles.', '/images/categories/metal-beam-crash-barriers.webp', 'Columns3', 4),
('post-and-guard-rails', 'Post & Guard Rails', 'Galvanized C-channel posts, tubular posts, offset spacer blocks, and bridge parapet rail assemblies.', 'Engineered anchoring components for highway safety containment systems.', '/images/categories/post-and-guard-rails.webp', 'Shield', 5),
('solar-blinkers', 'Solar Blinkers', 'Self-powered 300mm & 400mm solar flashing caution signals for road blackspots, toll booths, and railway crossings.', 'Round-the-clock hazard warning with zero external grid reliance.', '/images/categories/solar-blinkers.webp', 'Radio', 6),
('solar-lights', 'Solar Lights', 'Industrial all-in-one & two-in-one solar LED street lights and flashers for highways, freight lanes & railway colonies.', 'Robust standalone solar lighting systems incorporating high-efficacy LEDs and deep-cycle LiFePO4 batteries.', '/images/categories/solar-lights.webp', 'Sun', 7),
('other-road-railway-safety-products', 'Other Road & Railway Safety Products', 'Railway track warning boards, spring post delineators, heavy-duty rubber speed bumps, and retroreflective signs.', 'Complete infrastructure safety gear including RDSO-pattern level-crossing signage and virgin rubber speed breakers.', '/images/categories/other-safety-products.webp', 'Truck', 8)
ON CONFLICT (slug) DO NOTHING;

-- Insert Initial Featured Products (ZERO PRICING)
INSERT INTO public.products (category_slug, subcategory_slug, slug, name, short_desc, detailed_desc, standards_compliance, applications, materials, is_featured, is_active)
VALUES
(
    'road-studs',
    'solar-road-studs',
    'solar-led-aluminum-road-stud-360',
    '360° Solar LED Aluminium Road Stud (Heavy Duty)',
    'Cast aluminium alloy solar pavement stud with 6 ultra-bright LEDs and 30-tonne load rating for expressways.',
    'The Indkare 360° Solar LED Aluminium Road Stud is engineered specifically for Indian National Expressways and severe accident-prone curves. Cast from aircraft-grade ADC12 aluminium alloy.',
    ARRAY['IRC:SP:84', 'ASTM D4280', 'MoRTH Section 800', 'IP68 Certified'],
    ARRAY['National Expressways & Toll Plazas', 'Dangerous Blackspots & Curves', 'Bridge Decks & Flyovers'],
    ARRAY['ADC12 High-Pressure Die Cast Aluminium', 'Polycarbonate Optical Window', 'Solid Epoxy Potting Compound'],
    true,
    true
),
(
    'metal-beam-crash-barriers',
    'w-beam',
    'hot-dip-galvanized-w-beam-barrier',
    'Hot-Dip Galvanized W-Beam Metal Crash Barrier (MoRTH 811)',
    'Cold-rolled 3mm corrugated steel W-Beam barrier with 550 g/m² zinc coating for National & State Highways.',
    'Indkare W-Beam Crash Barriers represent the industry standard for highway energy attenuation and redirection. Precision cold roll-formed from certified Fe410 / Fe360 grade structural steel coil.',
    ARRAY['MoRTH Section 811', 'IRC:SP:84 / IRC:SP:99', 'AASHTO M180 Type 1 Class A', 'IS 2062 / IS 4759'],
    ARRAY['National Highways (NHAI) 4/6/8 Lane Expressways', 'Embankment & River Bridge Approaches', 'Sharp Hill Road Curves'],
    ARRAY['Hot-Dip Galvanized Structural Steel (Fe410)', 'Grade 4.6/8.8 Galvanized Fasteners'],
    true,
    true
),
(
    'solar-blinkers',
    '300mm-solar-amber-blinker',
    '300mm-solar-amber-blinker-light',
    '300mm Solar Powered Amber Warning Blinker (IP65)',
    'Standalone 300mm polycarbonate flashing yellow signal with 40W monocrystalline solar panel and lithium battery.',
    'The Indkare 300mm Solar Amber Blinker is an essential visual traffic calming system for hazardous intersections, sharp curves, and expressway toll plazas.',
    ARRAY['IRC:93', 'MoRTH Section 800', 'IP65 Weather Resistance'],
    ARRAY['Highway Blackspots & Intersection Approaches', 'Toll Booth Diverging Islands', 'Construction Diversion Points'],
    ARRAY['Engineering Polycarbonate', 'Aluminium Mounting Clamps', 'Grade A Solar Cells'],
    true,
    true
)
ON CONFLICT (slug) DO NOTHING;
