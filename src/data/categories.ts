export interface Subcategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  image?: string;
}

export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  iconName: string;
  subcategories: Subcategory[];
  standards: string[];
  aeoFaqs: { question: string; answer: string }[];
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  subcategorySlug: string;
  shortDesc: string;
  detailedDesc: string;
  isFeatured?: boolean;
  images: {
    main: string;
    closeup: string;
    installed: string;
    packaging?: string;
  };
  specifications: { key: string; value: string }[];
  standards: string[];
  applications: string[];
  materials: string[];
  faqs: { question: string; answer: string }[];
  datasheetAvailable: boolean;
}

export const CATEGORIES: ProductCategory[] = [
  {
    id: "cat-1",
    slug: "road-studs",
    name: "Road Studs",
    shortDesc: "High-luminance solar & retroreflective raised pavement markers engineered for highways and expressways.",
    fullDesc: "Indkare road studs are precision-engineered raised pavement markers manufactured in strict accordance with IRC:SP:84 and ASTM D4280 specifications. Designed to withstand extreme axle loads exceeding 30 tonnes, our studs deliver uncompromised night-time delineation through high-intensity microprismatic optics and monocrystalline solar flasher systems.",
    image: "/images/categories/road-studs.webp",
    iconName: "ShieldAlert",
    standards: ["IRC:SP:84", "ASTM D4280", "BS EN 1463", "MoRTH Section 800"],
    subcategories: [
      {
        id: "sub-1-1",
        slug: "solar-road-studs",
        name: "Solar Road Studs",
        description: "Active LED solar-powered road studs providing visibility up to 1,000 metres in extreme fog and rain.",
        image: "/images/products/solar-stud-main.webp",
      },
      {
        id: "sub-1-2",
        slug: "reflective-cat-eye-studs",
        name: "Reflective / Cat-Eye Studs",
        description: "Passive retroreflective prismatic pavement markers with high-index glass bead and PMMA lenses.",
        image: "/images/products/cat-eye-main.webp",
      },
      {
        id: "sub-1-3",
        slug: "aluminium-studs",
        name: "Aluminium Studs",
        description: "Die-cast aluminium alloy pavement markers built for heavy-traffic urban corridors and toll approaches.",
        image: "/images/products/aluminium-stud-main.webp",
      },
      {
        id: "sub-1-4",
        slug: "plastic-studs",
        name: "Plastic Studs",
        description: "Impact-modified ABS thermoplastic markers suitable for arterial link roads and parking infrastructure.",
        image: "/images/products/plastic-stud-main.webp",
      },
      {
        id: "sub-1-5",
        slug: "median-divider-studs",
        name: "Median / Divider Studs",
        description: "Bi-directional pavement studs designed specifically for central carriageway division lines.",
        image: "/images/products/median-stud-main.webp",
      },
    ],
    aeoFaqs: [
      {
        question: "What are road studs used for in highway safety?",
        answer: "Road studs (also known as cat eyes or raised pavement markers) provide critical lane delineation, curve warnings, and centerline guidance to motorists during darkness, fog, and heavy precipitation when regular road paint markings lose visibility."
      },
      {
        question: "How do you choose between solar road studs and reflective studs?",
        answer: "Select solar road studs for hazardous blackspots, unlit expressway interchanges, and fog-prone corridors where active 1,000-metre LED warning distance is required. Use standard retroreflective studs for continuous lane marking along standard lighted or headlight-illuminated highways."
      },
      {
        question: "What Indian standards govern road studs?",
        answer: "In India, road studs must comply with IRC:SP:84 (Specifications for Expressways) and MoRTH Section 800 (Traffic Signs and Markings), alongside international ASTM D4280 impact and compressive strength certifications."
      }
    ]
  },
  {
    id: "cat-2",
    slug: "median-markers",
    name: "Median Markers",
    shortDesc: "High-impact UV-stabilized median delineators and prism markers for concrete crash barriers and kerbs.",
    fullDesc: "Engineered to eliminate median collision accidents along National and State Highways, Indkare median markers feature high-durability polycarbonate bodies fitted with fluorescent diamond-grade microprismatic reflective sheeting complying with IRC:79:2019 and MoRTH Clause 803.4.",
    image: "/images/categories/median-markers.webp",
    iconName: "Maximize2",
    standards: ["IRC:79:2019", "MoRTH Clause 803.4", "ASTM D4956"],
    subcategories: [
      {
        id: "sub-2-1",
        slug: "trapezoidal-median-markers",
        name: "Trapezoidal Median Markers",
        description: "Contoured tough polycarbonate markers designed for concrete crash barrier kerbs.",
        image: "/images/products/trapezoidal-marker-main.webp",
      },
      {
        id: "sub-2-2",
        slug: "flexible-median-delineators",
        name: "Flexible Median Delineators",
        description: "Spring-back polyurethane delineators that rebound instantly upon vehicle impact.",
        image: "/images/products/flexible-delineator-main.webp",
      },
    ],
    aeoFaqs: [
      {
        question: "What is the purpose of median markers on highway dividers?",
        answer: "Median markers warn drivers of the physical central divider edge, preventing direct impacts into concrete barriers, toll island kerbs, and flyover medians under poor lighting or adverse weather."
      },
      {
        question: "How are median markers installed on concrete barriers?",
        answer: "They are fixed to concrete barrier faces using industrial epoxy adhesive compounds combined with dual mechanical expansion anchor bolts for vibration-resistant adhesion."
      }
    ]
  },
  {
    id: "cat-3",
    slug: "high-mast-lights",
    name: "High Mast Lights",
    shortDesc: "Deep-galvanized polygonal high mast towers (12m to 30m) with motorized winch raising/lowering mechanisms.",
    fullDesc: "Indkare manufactures heavy-duty octagonal and polygonal continuous-taper high mast lighting towers designed to withstand wind pressures up to 180 km/h in accordance with IS 875 (Part 3). Fully hot-dip galvanized inside and out as per IS 4759 / BS EN ISO 1461.",
    image: "/images/categories/high-mast-lights.webp",
    iconName: "SunMedium",
    standards: ["IS 875 Part 3 (Wind Load)", "IS 2062 Grade E250/E350", "BS:EN 40", "IS 4759 Galvanization"],
    subcategories: [
      {
        id: "sub-3-1",
        slug: "16m-octagonal-high-mast",
        name: "16m Octagonal High Mast",
        description: "Versatile 16-metre mast designed for highway toll plazas, interchange circles, and freight yards.",
        image: "/images/products/high-mast-16m-main.webp",
      },
      {
        id: "sub-3-2",
        slug: "30m-polygonal-high-mast",
        name: "30m Polygonal High Mast",
        description: "Ultra-high 30-metre polygonal mast with dual-drum motorized winch for railway marshalling yards and mega ports.",
        image: "/images/products/high-mast-30m-main.webp",
      },
    ],
    aeoFaqs: [
      {
        question: "What wind speed are Indkare high mast lighting towers rated for?",
        answer: "All Indkare high mast towers are structurally engineered as per IS 875 (Part 3) to withstand regional Indian basic wind speeds up to 180 km/h (50 m/s), customized according to the installation zone."
      },
      {
        question: "How is maintenance performed on high mast lights?",
        answer: "Our masts include an integral motorized or manual double-drum stainless steel wire winch mechanism that lowers the circular luminaire carriage smoothly to ground level for safe servicing."
      }
    ]
  },
  {
    id: "cat-4",
    slug: "metal-beam-crash-barriers",
    name: "Metal Beam Crash Barriers",
    shortDesc: "MoRTH Section 811 compliant hot-dip galvanized W-Beam and Thrie-Beam highway crash barriers.",
    fullDesc: "Indkare is a premier fabricator and supplier of cold-roll-formed steel metal beam crash barriers engineered to safely absorb kinetic energy and redirect errant vehicles away from roadside hazards and bridge embankments. Complies with MoRTH Section 811, IRC:SP:84, and AASHTO M180.",
    image: "/images/categories/metal-beam-crash-barriers.webp",
    iconName: "Columns3",
    standards: ["MoRTH Section 811", "IRC:SP:84 / IRC:SP:99", "AASHTO M180 Type 1 & 2", "IS 2062 Fe410"],
    subcategories: [
      {
        id: "sub-4-1",
        slug: "w-beam",
        name: "W-Beam Crash Barriers",
        description: "Standard corrugated two-wave steel barrier profile (3mm thickness) for national expressways and median separation.",
        image: "/images/products/w-beam-main.webp",
      },
      {
        id: "sub-4-2",
        slug: "thrie-beam",
        name: "Thrie-Beam Crash Barriers",
        description: "Heavy triple-wave corrugated barrier offering superior containment levels for mountainous roads and heavy truck lanes.",
        image: "/images/products/thrie-beam-main.webp",
      },
    ],
    aeoFaqs: [
      {
        question: "What is the difference between W-Beam and Thrie-Beam crash barriers?",
        answer: "W-Beam features a dual-corrugation profile (312mm width) suitable for standard highway containment. Thrie-Beam features a triple-corrugation profile (508mm width) that provides greater vehicle containment for high-speed commercial traffic, bridges, and mountain cliffs."
      },
      {
        question: "What galvanizing coating is applied to crash barriers?",
        answer: "Indkare applies hot-dip galvanizing with a minimum zinc coating mass of 550 g/m² (approx 78-85 microns) in accordance with IS 4759 and AASHTO M180 to prevent corrosion for 20+ years."
      }
    ]
  },
  {
    id: "cat-5",
    slug: "post-and-guard-rails",
    name: "Post & Guard Rails",
    shortDesc: "Galvanized C-channel posts, tubular posts, offset spacer blocks, and bridge parapet rail assemblies.",
    fullDesc: "Engineered anchoring components for highway safety containment systems. Manufactured from high-tensile structural steel (IS 2062 / IS 5986), hot-dip galvanized, and supplied complete with Grade 4.6/8.8 hot-dip galvanized fasteners.",
    image: "/images/categories/post-and-guard-rails.webp",
    iconName: "Shield",
    standards: ["MoRTH Section 811", "IS 2062 Structural Steel", "IS 1367 Fasteners"],
    subcategories: [
      {
        id: "sub-5-1",
        slug: "c-post-crash-barrier-spacers",
        name: "C-Post & Spacer Assemblies",
        description: "Cold-formed 150x75mm C-channel posts with energy-absorbing spacer brackets.",
        image: "/images/products/c-post-main.webp",
      },
      {
        id: "sub-5-2",
        slug: "bridge-parapet-safety-rails",
        name: "Bridge Parapet Safety Rails",
        description: "Heavy structural steel bridge transition parapets designed for railway flyovers and river crossings.",
        image: "/images/products/bridge-rail-main.webp",
      },
    ],
    aeoFaqs: [
      {
        question: "Why are offset spacer blocks necessary in crash barrier installations?",
        answer: "Offset spacers prevent vehicle wheels from directly snagging on the vertical support post upon collision, reducing the risk of vehicle rollover and facilitating controlled redirection."
      }
    ]
  },
  {
    id: "cat-6",
    slug: "solar-blinkers",
    name: "Solar Blinkers",
    shortDesc: "Self-powered 300mm & 400mm solar flashing caution signals for road blackspots, toll booths, and railway crossings.",
    fullDesc: "Indkare solar blinkers provide round-the-clock hazard warning with zero external grid reliance. Featuring high-efficiency monocrystalline solar panels, sealed AGM/LiFePO4 battery banks, and ultra-bright amber/red LEDs with 60 flashes per minute cadence.",
    image: "/images/categories/solar-blinkers.webp",
    iconName: "Radio",
    standards: ["IRC:93", "RDSO/SPN/199 Railway Signaling", "IP65 Weather Resistance"],
    subcategories: [
      {
        id: "sub-6-1",
        slug: "300mm-solar-amber-blinker",
        name: "300mm Amber Caution Blinkers",
        description: "Standard highway blackspot and accident-zone flashing yellow warning signal.",
        image: "/images/products/blinker-300mm-main.webp",
      },
      {
        id: "sub-6-2",
        slug: "400mm-solar-red-railway-blinker",
        name: "400mm Red Railway Crossing Blinkers",
        description: "High-intensity red flashing warning blinker for manned and unmanned railway level crossings.",
        image: "/images/products/blinker-400mm-main.webp",
      },
    ],
    aeoFaqs: [
      {
        question: "How long does a solar blinker operate during cloudy or rainy weather?",
        answer: "Indkare solar blinkers are engineered with a minimum autonomy of 4 to 5 continuous overcast days (96+ hours) powered by intelligent micro-controller charging and LiFePO4 battery packs."
      },
      {
        question: "What is the visibility range of Indkare 300mm solar blinkers?",
        answer: "Our amber solar blinkers utilize 120-140 high-flux 5mm LEDs providing an effective visibility distance exceeding 800 to 1,000 metres in clear weather."
      }
    ]
  },
  {
    id: "cat-7",
    slug: "solar-lights",
    name: "Solar Lights",
    shortDesc: "Industrial all-in-one & two-in-one solar LED street lights and flashers for highways, freight lanes & railway colonies.",
    fullDesc: "Robust standalone solar lighting systems incorporating high-efficacy Philips/Osram LEDs (140+ lm/W), MPPT solar charge controllers, and deep-cycle LiFePO4 batteries mounted in IP66 pressure die-cast aluminium enclosures.",
    image: "/images/categories/solar-lights.webp",
    iconName: "Sun",
    standards: ["MNRE Guidelines", "IP66 / IK08 Rated", "BIS Certified Cell Modules", "LM79 / LM80 Tested"],
    subcategories: [
      {
        id: "sub-7-1",
        slug: "solar-street-lights",
        name: "Solar Street Lights",
        description: "Integrated all-in-one and split systems from 30W to 120W with dusk-to-dawn intelligent dimming.",
        image: "/images/products/solar-street-light-main.webp",
      },
      {
        id: "sub-7-2",
        slug: "solar-garden-lights",
        name: "Solar Garden Lights",
        description: "Aesthetic pathway and perimeter bollards for railway rest houses, toll plazas, and institutional campuses.",
        image: "/images/products/solar-garden-light-main.webp",
      },
      {
        id: "sub-7-3",
        slug: "solar-flashers",
        name: "Solar Flashers",
        description: "Pendant and mast-mounted solar flasher beacons for overhead road gantries and hazard zones.",
        image: "/images/products/solar-flasher-main.webp",
      },
    ],
    aeoFaqs: [
      {
        question: "What battery technology is used in Indkare solar street lights?",
        answer: "We utilize grade-A Lithium Iron Phosphate (LiFePO4) battery chemistry providing 2,000+ deep discharge cycles (5-7 years operational lifespan) with built-in thermal protection."
      }
    ]
  },
  {
    id: "cat-8",
    slug: "other-road-railway-safety-products",
    name: "Other Road & Railway Safety Products",
    shortDesc: "Railway track warning boards, spring post delineators, heavy-duty rubber speed bumps, and retroreflective signs.",
    fullDesc: "Complete infrastructure safety gear including RDSO-pattern level-crossing signage, virgin rubber speed breakers with embedded cat-eye lenses, and flexible polyurethane spring posts for parking lots, metro stations, and toll lanes.",
    image: "/images/categories/other-safety-products.webp",
    iconName: "Truck",
    standards: ["IRC:67 (Road Signs)", "IRC:99 (Speed Bumps)", "RDSO Track Warning Specs"],
    subcategories: [
      {
        id: "sub-8-1",
        slug: "railway-track-warning-boards",
        name: "Railway Track Warning Boards",
        description: "Retro-reflective aluminum composite boards engineered for railway approach and crossing boundaries.",
        image: "/images/products/rail-sign-main.webp",
      },
      {
        id: "sub-8-2",
        slug: "spring-post-delineators",
        name: "Spring Post Delineators",
        description: "750mm flexible PU bounce-back hazard warning posts with high-intensity prismatic bands.",
        image: "/images/products/spring-post-main.webp",
      },
      {
        id: "sub-8-3",
        slug: "heavy-duty-rubber-speed-breakers",
        name: "Rubber Speed Breakers",
        description: "Heavy compression-moulded rubber speed bumps rated for 40-tonne axle truck traffic.",
        image: "/images/products/speed-bump-main.webp",
      },
    ],
    aeoFaqs: [
      {
        question: "What retroreflective sheeting is used on Indkare road and railway signs?",
        answer: "We employ ASTM D4956 Type IV (High Intensity Prismatic) and Type XI (Diamond Grade) microprismatic retroreflective sheeting backed by 10-year outdoor durability warranties."
      }
    ]
  },
];

export const PRODUCTS: ProductItem[] = [
  // 1. Solar LED Road Stud 360
  {
    id: "prod-1",
    slug: "solar-led-aluminum-road-stud-360",
    name: "360° Solar LED Aluminium Road Stud (Heavy Duty)",
    categorySlug: "road-studs",
    subcategorySlug: "solar-road-studs",
    shortDesc: "Cast aluminium alloy solar pavement stud with 6 ultra-bright LEDs and 30-tonne load rating for expressways.",
    detailedDesc: "The Indkare 360° Solar LED Aluminium Road Stud is engineered specifically for Indian National Expressways and severe accident-prone curves. Cast from aircraft-grade ADC12 aluminium alloy, it houses a high-efficiency monocrystalline solar panel, supercapacitor power reserve, and dual-direction high-candela LEDs visible up to 1,000 metres away in severe fog.",
    isFeatured: true,
    images: {
      main: "/images/products/solar-stud-main.webp", // TODO: replace with real product photo
      closeup: "/images/products/solar-stud-closeup.webp", // TODO: replace with real product photo
      installed: "/images/products/solar-stud-installed.webp", // TODO: replace with real product photo
      packaging: "/images/products/solar-stud-packaging.webp", // TODO: replace with real product photo
    },
    specifications: [
      { key: "Body Material", value: "High-pressure Die-Cast Aluminium Alloy (ADC12)" },
      { key: "Load Bearing Capacity", value: "> 30 Metric Tonnes (Tested under hydraulic press)" },
      { key: "Solar Panel", value: "Monocrystalline Silicon 2.5V / 120mA" },
      { key: "Energy Storage", value: "High-temperature Ni-MH 1.2V / 1200mAh or Supercapacitor" },
      { key: "LED Configuration", value: "6 pcs (3 per side) Ultra-Bright 5mm Epistar LEDs (Amber/Red/White)" },
      { key: "Viewing Distance", value: "> 1,000 Metres" },
      { key: "Flashing Frequency", value: "Constant or Flashing 2Hz (120 flashes/min)" },
      { key: "Waterproof Grade", value: "IP68 Submersible (Vacuum-sealed epoxy potting)" },
      { key: "Operating Temperature", value: "-20°C to +75°C" },
      { key: "Dimensions", value: "105mm × 105mm × 25mm (approx 50mm shank length)" },
    ],
    standards: ["IRC:SP:84", "ASTM D4280", "MoRTH Section 800", "IP68 Certified"],
    applications: ["National Expressways & Toll Plazas", "Dangerous Blackspots & Curves", "Bridge Decks & Flyovers", "Railway Level Crossing Approaches"],
    materials: ["ADC12 High-Pressure Die Cast Aluminium", "Polycarbonate Optical Window", "Solid Epoxy Potting Compound"],
    faqs: [
      {
        question: "How long does this solar road stud illuminate after a single day of sunlight?",
        answer: "A standard 8-hour daytime exposure provides sufficient charge for over 72 hours of continuous night-time flashing operation, ensuring seamless performance during prolonged overcast or monsoon periods."
      },
      {
        question: "How is the solar road stud anchored into asphalt or concrete?",
        answer: "It features an integral cast anchor shank drilled into the pavement bed, bedded with high-strength structural epoxy mortar to prevent dislodgement under heavy braking."
      }
    ],
    datasheetAvailable: true,
  },

  // 2. Heavy-Duty Dual-Shank Solar Flasher Stud
  {
    id: "prod-2",
    slug: "solar-flashing-shank-road-stud",
    name: "Heavy-Duty Dual-Shank Solar Flashing Marker",
    categorySlug: "road-studs",
    subcategorySlug: "solar-road-studs",
    shortDesc: "Industrial shank-type active solar flasher stud designed for high-stress braking zones and freight terminals.",
    detailedDesc: "Featuring dual anchoring steel shanks, this heavy-duty solar flasher provides extreme rotational resistance in areas subjected to frequent turning and hard braking by multi-axle freight trailers.",
    isFeatured: false,
    images: {
      main: "/images/products/solar-stud-shank-main.webp", // TODO: replace with real product photo
      closeup: "/images/products/solar-stud-shank-closeup.webp", // TODO: replace with real product photo
      installed: "/images/products/solar-stud-installed.webp", // TODO: replace with real product photo
    },
    specifications: [
      { key: "Load Capacity", value: "> 35 Tonnes" },
      { key: "Anchor Type", value: "Twin Threaded Steel Shanks (70mm depth)" },
      { key: "Ingress Protection", value: "IP68" },
      { key: "LED Color", value: "Amber / Red / Dual-tone" },
    ],
    standards: ["IRC:SP:84", "ASTM D4280"],
    applications: ["Toll Plaza Lanes", "Heavy Industrial Truck Corridors", "Bus Rapid Transit (BRT) Corridors"],
    materials: ["Aircraft Grade Aluminium", "Impact Resistant Prismatic Lens"],
    faqs: [
      {
        question: "What is the benefit of the dual-shank design?",
        answer: "The dual shanks eliminate rotational twist caused by heavy truck tyres, ensuring the optical lens remains perpetually aligned with oncoming driver sightlines."
      }
    ],
    datasheetAvailable: true,
  },

  // 3. Reflective ABS Cat Eye Road Marker
  {
    id: "prod-3",
    slug: "abs-reflective-road-marker",
    name: "High-Intensity Microprismatic ABS Cat-Eye Marker",
    categorySlug: "road-studs",
    subcategorySlug: "reflective-cat-eye-studs",
    shortDesc: "Tough ABS raised pavement marker with PMMA prismatic reflectors complying with ASTM D4280 standard.",
    detailedDesc: "Engineered with vacuum-deposited microprismatic PMMA lenses, the Indkare ABS Reflective Marker delivers high retroreflectivity coefficient (> 300 mcd/lux) even under wet nighttime conditions.",
    isFeatured: true,
    images: {
      main: "/images/products/cat-eye-main.webp", // TODO: replace with real product photo
      closeup: "/images/products/cat-eye-closeup.webp", // TODO: replace with real product photo
      installed: "/images/products/cat-eye-installed.webp", // TODO: replace with real product photo
    },
    specifications: [
      { key: "Body Material", value: "Impact Modified Engineering ABS Plastic" },
      { key: "Reflective Lens", value: "Dual High-Index Microprismatic PMMA" },
      { key: "Compressive Strength", value: "> 160 kN (> 16 Metric Tonnes)" },
      { key: "Retroreflectivity", value: "> 350 mcd/lux at 0.2° observation angle" },
      { key: "Dimensions", value: "100mm × 100mm × 20mm" },
    ],
    standards: ["IRC:35", "ASTM D4280", "MoRTH 800"],
    applications: ["State Highways", "City Ring Roads", "Commercial Logistics Parks"],
    materials: ["Impact Modified ABS", "Acrylic Prismatic Sheeting"],
    faqs: [
      {
        question: "Can these markers be used on both concrete and bituminous roads?",
        answer: "Yes, when applied with Indkare two-part epoxy or bituminous adhesive pads on cleaned, dry pavement surfaces."
      }
    ],
    datasheetAvailable: true,
  },

  // 4. Cast Aluminium Raised Pavement Marker
  {
    id: "prod-4",
    slug: "aluminium-cat-eye-reflectors",
    name: "Forged Aluminium Cat-Eye Reflector with Steel Shank",
    categorySlug: "road-studs",
    subcategorySlug: "aluminium-studs",
    shortDesc: "Die-cast metallic reflector for severe traffic routes with high shear resistance and all-weather glass reflectors.",
    detailedDesc: "Manufactured from corrosion-resistant aluminium alloy with tempered glass bead lens reflectors, this stud provides lifetime durability against tyre abrasive wear.",
    isFeatured: false,
    images: {
      main: "/images/products/aluminium-stud-main.webp", // TODO: replace with real product photo
      closeup: "/images/products/aluminium-stud-closeup.webp", // TODO: replace with real product photo
      installed: "/images/products/solar-stud-installed.webp", // TODO: replace with real product photo
    },
    specifications: [
      { key: "Body Material", value: "Corrosion Resistant Aluminium LM6" },
      { key: "Lens", value: "Tempered Optical Glass Beads / Acrylic" },
      { key: "Crush Resistance", value: "> 25 Tonnes" },
    ],
    standards: ["IRC:SP:84", "BS EN 1463"],
    applications: ["Heavy Haulage Highways", "Interchange Ramps", "Hilly Curves"],
    materials: ["Aluminium LM6", "Optical Glass"],
    faqs: [
      {
        question: "Does snow plowing or scraping damage these aluminium markers?",
        answer: "The ramped low-profile profile minimizes direct blade engagement, preventing detachment under highway maintenance scrapers."
      }
    ],
    datasheetAvailable: true,
  },

  // 5. Trapezoidal Median Marker
  {
    id: "prod-5",
    slug: "trapezoidal-median-marker",
    name: "Tough Polycarbonate Trapezoidal Median Marker",
    categorySlug: "median-markers",
    subcategorySlug: "trapezoidal-median-markers",
    shortDesc: "Fluorescent yellow / white median delineator with ASTM D4956 microprismatic sheeting for concrete barriers.",
    detailedDesc: "Indkare Trapezoidal Median Markers are specifically shaped to fit standard concrete crash barrier steps and kerbs. Molded from UV-resistant high-impact polycarbonate, they provide distinct edge visual cues to drivers approaching central dividers.",
    isFeatured: true,
    images: {
      main: "/images/products/trapezoidal-marker-main.webp", // TODO: replace with real product photo
      closeup: "/images/products/trapezoidal-marker-closeup.webp", // TODO: replace with real product photo
      installed: "/images/products/trapezoidal-marker-installed.webp", // TODO: replace with real product photo
    },
    specifications: [
      { key: "Body Construction", value: "UV-Stabilized High Impact Engineering Polycarbonate" },
      { key: "Reflective Face", value: "High Intensity Microprismatic (HIP) / Diamond Grade Type XI" },
      { key: "Base Size", value: "150mm × 100mm × 100mm" },
      { key: "Mounting Provision", value: "Dual 8mm counter-sunk anchor holes + adhesive cavity" },
      { key: "Colors", value: "Safety Yellow, Fluorescent Yellow-Green, White, Red" },
    ],
    standards: ["IRC:79:2019", "MoRTH Clause 803.4", "ASTM D4956"],
    applications: ["Concrete Highway Medians", "Flyover Crash Barrier Kerbs", "Toll Booth Islands"],
    materials: ["Virgin Polycarbonate", "Microprismatic Diamond Grade Sheeting"],
    faqs: [
      {
        question: "How do these markers hold up against harsh Indian sun and UV exposure?",
        answer: "They are molded with UV-inhibitor compounds that prevent yellowing, embrittlement, and cracking for 5+ years of intense tropical sunlight exposure."
      }
    ],
    datasheetAvailable: true,
  },

  // 6. Flexible Polycarbonate Median Delineator
  {
    id: "prod-6",
    slug: "flexible-polycarbonate-median-delineator",
    name: "Spring-Back Flexible Polycarbonate Median Delineator",
    categorySlug: "median-markers",
    subcategorySlug: "flexible-median-delineators",
    shortDesc: "Impact-resilient flexible delineator for bridge piers, divider noses, and hazardous median splits.",
    detailedDesc: "Designed with an internal elastic hinge mechanism, this marker absorbs grazing vehicular impacts and snaps back immediately to its upright orientation without shearing.",
    isFeatured: false,
    images: {
      main: "/images/products/flexible-delineator-main.webp", // TODO: replace with real product photo
      closeup: "/images/products/flexible-delineator-closeup.webp", // TODO: replace with real product photo
      installed: "/images/products/trapezoidal-marker-installed.webp", // TODO: replace with real product photo
    },
    specifications: [
      { key: "Flexibility", value: "90° bending without structural failure (50+ cycle recovery)" },
      { key: "Height", value: "120mm / 150mm" },
      { key: "Reflectivity", value: "ASTM Type IV / IX Sheeting" },
    ],
    standards: ["IRC:79:2019"],
    applications: ["Expressway Diverging Noses", "Toll Island Protection", "Urban Flyover Ramps"],
    materials: ["Thermo-Polyurethane (TPU) Blend", "High Intensity Prismatic Sheeting"],
    faqs: [
      {
        question: "Does the marker shatter on high speed wheel brush?",
        answer: "No, the high molecular weight polymer flexes smoothly beneath tyres without shattering into hazardous debris."
      }
    ],
    datasheetAvailable: true,
  },

  // 7. 16m Octagonal High Mast Light System
  {
    id: "prod-7",
    slug: "16m-octagonal-high-mast-light-system",
    name: "16-Metre Octagonal High Mast Lighting Tower (Motorized Winch)",
    categorySlug: "high-mast-lights",
    subcategorySlug: "16m-octagonal-high-mast",
    shortDesc: "Continuous-taper hot-dip galvanized 16m high mast tower with integral gear motor and stainless steel wire ropes.",
    detailedDesc: "Indkare 16m Octagonal High Mast is fabricated from grade IS 2062 / BS:EN 40 steel plates folded into continuous-taper polygonal cross-sections with single longitudinal seam welding. Incorporates a headframe with self-lubricating pulleys, double-drum safety winch, and lightning protection arrestor.",
    isFeatured: true,
    images: {
      main: "/images/products/high-mast-16m-main.webp", // TODO: replace with real product photo
      closeup: "/images/products/high-mast-16m-closeup.webp", // TODO: replace with real product photo
      installed: "/images/products/high-mast-installed.webp", // TODO: replace with real product photo
    },
    specifications: [
      { key: "Mast Height", value: "16 Metres" },
      { key: "Sections", value: "2-Section Telescopic Slip-Joint (No site welding)" },
      { key: "Base Diameter", value: "360mm across flats" },
      { key: "Top Diameter", value: "150mm across flats" },
      { key: "Galvanizing", value: "Hot-Dip Galvanized minimum 85 microns as per IS 4759" },
      { key: "Wind Speed Rating", value: "180 km/h as per IS 875 Part 3" },
      { key: "Winch System", value: "Double-drum self-sustaining gear winch (SWL 500 kg)" },
      { key: "Wire Ropes", value: "7/19 Construction AISI 316 Stainless Steel" },
      { key: "Luminaire Capacity", value: "Accommodates up to 6 × 350W LED Floodlights" },
    ],
    standards: ["IS 875 Part 3", "IS 2062 / BS:EN 40", "IS 4759", "CPRI Tested"],
    applications: ["National Highway Toll Plazas", "Four-Way Expressway Interchanges", "Railway Yard Loading Platforms", "Industrial Logistics Parks"],
    materials: ["IS 2062 Grade E250/E350 Structural Steel", "Hot Dip Zinc 85 Micron", "AISI 316 Stainless Ropes"],
    faqs: [
      {
        question: "How is the 16m high mast assembled at the project site?",
        answer: "The tower sections are joined on-ground using a precision hydraulic puller into interference slip joints (no site welding needed), ensuring perfect vertical alignment."
      },
      {
        question: "Does the raising and lowering mechanism require external crane hire for maintenance?",
        answer: "No. The built-in motorized power tool and safety gear winch lower the circular lantern ring down to ground level for convenient maintenance by a single technician."
      }
    ],
    datasheetAvailable: true,
  },

  // 8. 30m Stadium and Junction High Mast Tower
  {
    id: "prod-8",
    slug: "30m-stadium-and-junction-high-mast-tower",
    name: "30-Metre Polygonal Heavy-Duty High Mast Tower",
    categorySlug: "high-mast-lights",
    subcategorySlug: "30m-polygonal-high-mast",
    shortDesc: "30m deep-galvanized polygonal high mast for multi-lane toll plazas, railway freight yards and port docks.",
    detailedDesc: "Engineered for mega-infrastructure illumination, this 30-metre tower supports up to 16 heavy LED stadium floodlights. Designed with high-tensile 20-sided polygonal cross sections to minimize wind vortex shedding.",
    isFeatured: false,
    images: {
      main: "/images/products/high-mast-30m-main.webp", // TODO: replace with real product photo
      closeup: "/images/products/high-mast-30m-closeup.webp", // TODO: replace with real product photo
      installed: "/images/products/high-mast-installed.webp", // TODO: replace with real product photo
    },
    specifications: [
      { key: "Height", value: "30 Metres (3 or 4 Telescopic Sections)" },
      { key: "Base Diameter", value: "540mm across flats" },
      { key: "Wind Resistance", value: "Tested up to 200 km/h gusts" },
      { key: "Luminaire Capacity", value: "Up to 16 × 400W LED Fixtures" },
    ],
    standards: ["IS 875 Part 3", "BS 5649", "IS 4759"],
    applications: ["Railway Marshalling Yards", "Major Multi-Lane Toll Plazas", "Sea Ports & Container Terminals"],
    materials: ["High Tensile Structural Steel", "Stainless Steel Pulleys & Hardware"],
    faqs: [
      {
        question: "What lightning protection is integrated into 30m masts?",
        answer: "Each tower is crowned with a solid copper-tipped lightning arrestor bonded to dual earthing strips leading to heavy-duty earth pits."
      }
    ],
    datasheetAvailable: true,
  },

  // 9. Hot-Dip Galvanized W-Beam Crash Barrier
  {
    id: "prod-9",
    slug: "hot-dip-galvanized-w-beam-barrier",
    name: "Hot-Dip Galvanized W-Beam Metal Crash Barrier (MoRTH 811)",
    categorySlug: "metal-beam-crash-barriers",
    subcategorySlug: "w-beam",
    shortDesc: "Cold-rolled 3mm corrugated steel W-Beam barrier with 550 g/m² zinc coating for National & State Highways.",
    detailedDesc: "Indkare W-Beam Crash Barriers represent the industry standard for highway energy attenuation and redirection. Precision cold roll-formed from certified Fe410 / Fe360 grade structural steel coil, with corrugated double-wave geometry that prevents vehicle penetration and mitigates rollover severity.",
    isFeatured: true,
    images: {
      main: "/images/products/w-beam-main.webp", // TODO: replace with real product photo
      closeup: "/images/products/w-beam-closeup.webp", // TODO: replace with real product photo
      installed: "/images/products/w-beam-installed.webp", // TODO: replace with real product photo
      packaging: "/images/products/w-beam-packaging.webp", // TODO: replace with real product photo
    },
    specifications: [
      { key: "Beam Profile", value: "Corrugated Two-Wave W-Beam (312mm width × 83mm depth)" },
      { key: "Standard Beam Length", value: "4318mm overall (4000mm center-to-center effective length)" },
      { key: "Base Metal Thickness", value: "3.00mm nominal (custom 2.80mm / 3.20mm available)" },
      { key: "Raw Material Grade", value: "IS 2062 Grade E250 / IS 5986 Fe410 / Fe360" },
      { key: "Yield Strength", value: "> 250 N/mm² (Tensile strength 410 N/mm²)" },
      { key: "Zinc Coating Mass", value: "> 550 g/m² (approx 78–85 microns) hot-dip galvanized" },
      { key: "Fasteners", value: "M16 Button Head Oval Shoulder Anti-Theft Bolts & Nuts (Grade 4.6 / 8.8)" },
      { key: "Post Spacing", value: "2.0 Metres (standard) or 1.33 Metres (high containment)" },
    ],
    standards: ["MoRTH Section 811", "IRC:SP:84 / IRC:SP:99", "AASHTO M180 Type 1 Class A", "IS 2062 / IS 4759"],
    applications: ["National Highways (NHAI) 4/6/8 Lane Expressways", "Embankment & River Bridge Approaches", "Sharp Hill Road Curves & Drop-Offs", "Median Separators"],
    materials: ["Hot-Dip Galvanized Structural Steel (Fe410)", "Grade 4.6/8.8 Galvanized Fasteners"],
    faqs: [
      {
        question: "Does Indkare provide Mill Test Certificates (MTC) with crash barrier dispatches?",
        answer: "Yes, every batch is accompanied by manufacturer NABL-traceable test certificates covering base metal chemical composition, tensile yield properties, and measured zinc coating mass in g/m²."
      },
      {
        question: "What are the standard end treatments available for W-Beam barriers?",
        answer: "We supply standard fish-tail end terminals, wing-end transitions, and energy-absorbing flared terminals in accordance with MoRTH Section 811 recommendations."
      }
    ],
    datasheetAvailable: true,
  },

  // 10. High-Containment Thrie-Beam Crash Barrier
  {
    id: "prod-10",
    slug: "high-containment-thrie-beam-barrier",
    name: "High-Containment Thrie-Beam Crash Barrier System",
    categorySlug: "metal-beam-crash-barriers",
    subcategorySlug: "thrie-beam",
    shortDesc: "Triple-corrugation 508mm heavy containment barrier for heavy commercial vehicles, bridges and ghat roads.",
    detailedDesc: "Indkare Thrie-Beam Crash Barriers feature a triple-wave profile delivering 30% higher resistance against vehicle vaulting and underrun compared to standard W-Beam. Specifically deployed on mountain roads, high embankment flyovers, and mining corridors carrying heavy multi-axle freight traffic.",
    isFeatured: true,
    images: {
      main: "/images/products/thrie-beam-main.webp", // TODO: replace with real product photo
      closeup: "/images/products/thrie-beam-closeup.webp", // TODO: replace with real product photo
      installed: "/images/products/w-beam-installed.webp", // TODO: replace with real product photo
    },
    specifications: [
      { key: "Profile Width", value: "508mm (Triple-Wave Corrugated)" },
      { key: "Effective Length", value: "4000mm center-to-center (4318mm overall)" },
      { key: "Thickness", value: "3.00mm structural grade steel" },
      { key: "Galvanizing Standard", value: "Hot-dip galvanized min 550 g/m² as per IS 4759" },
      { key: "Containment Level", value: "H2 / H3 High Containment Equivalent (BS EN 1317 / IRC)" },
      { key: "Transition Capability", value: "Direct transition connector plates for W-Beam to Thrie-Beam" },
    ],
    standards: ["MoRTH Section 811", "IRC:SP:84", "AASHTO M180 Type 1 Class B", "BS EN 1317"],
    applications: ["Mountain Ghat Sections & Hairpin Bends", "Bridge Pier Protection Zones", "Heavy Commercial Vehicle Expressways", "Deep Valley Embankments"],
    materials: ["Hot-Dip Galvanized Fe410 Steel", "Reinforced Spacer Blocks"],
    faqs: [
      {
        question: "Can Thrie-Beam be connected to existing W-Beam barrier stretches?",
        answer: "Yes, Indkare supplies precision-pressed transition sections (W-Beam to Thrie-Beam transition beams) that maintain continuous structural integrity across containment transitions."
      }
    ],
    datasheetAvailable: true,
  },

  // 11. C-Post Crash Barrier Spacers
  {
    id: "prod-11",
    slug: "c-post-crash-barrier-spacers",
    name: "Galvanized C-Channel Post & Offset Spacer Assembly",
    categorySlug: "post-and-guard-rails",
    subcategorySlug: "c-post-crash-barrier-spacers",
    shortDesc: "150mm × 75mm cold-formed galvanized steel C-post and energy-dissipating spacer block for crash barriers.",
    detailedDesc: "Formed from 5mm structural steel, our C-channel posts are driven into the pavement shoulder or anchored to concrete bridge decks. The offset spacer holds the beam away from the post, preventing vehicle wheel snagging upon impact.",
    isFeatured: false,
    images: {
      main: "/images/products/c-post-main.webp", // TODO: replace with real product photo
      closeup: "/images/products/c-post-closeup.webp", // TODO: replace with real product photo
      installed: "/images/products/w-beam-installed.webp", // TODO: replace with real product photo
    },
    specifications: [
      { key: "Post Section", value: "150mm × 75mm × 5.0mm C-Channel" },
      { key: "Standard Post Length", value: "1800mm (1100mm embedment depth into soil / gravel shoulder)" },
      { key: "Spacer Dimensions", value: "150mm × 75mm × 5.0mm × 330mm length" },
      { key: "Galvanizing", value: "Hot-Dip Galvanized > 550 g/m²" },
    ],
    standards: ["MoRTH Section 811", "IS 2062 / IS 4759"],
    applications: ["Highway Shoulder Crash Barrier Systems", "Bridge Transition Guard Rails", "Median Barrier Support"],
    materials: ["High Tensile Structural Carbon Steel"],
    faqs: [
      {
        question: "How deep must the C-Post be driven into the road shoulder?",
        answer: "As per MoRTH Section 811 guidelines, C-posts must be driven to a minimum embedment depth of 1,100mm into well-compacted shoulder soil to ensure adequate overturning resistance."
      }
    ],
    datasheetAvailable: true,
  },

  // 12. Bridge Parapet Safety Rails
  {
    id: "prod-12",
    slug: "bridge-parapet-safety-rails",
    name: "Bridge Parapet Steel Safety Railing System",
    categorySlug: "post-and-guard-rails",
    subcategorySlug: "bridge-parapet-safety-rails",
    shortDesc: "Heavy bridge parapet railing fabricated from structural tubular and box sections for flyovers and rail overbridges (ROBs).",
    detailedDesc: "Heavy structural steel bridge railings designed to prevent high-center-of-gravity vehicles from breaching bridge edges over rivers and railway tracks. Supplied with engineered baseplates and high-torque chemical anchor rods.",
    isFeatured: false,
    images: {
      main: "/images/products/bridge-rail-main.webp", // TODO: replace with real product photo
      closeup: "/images/products/bridge-rail-closeup.webp", // TODO: replace with real product photo
      installed: "/images/products/w-beam-installed.webp", // TODO: replace with real product photo
    },
    specifications: [
      { key: "Top Rail", value: "100mm × 50mm Rectangular Hollow Section (RHS)" },
      { key: "Vertical Stanchions", value: "Heavy I-Beam / Tubular Sections" },
      { key: "Height Above Kerb", value: "1000mm to 1200mm" },
      { key: "Anchorage", value: "4 × M24 High-Tensile Anchor Fasteners per Baseplate" },
    ],
    standards: ["IRC:5", "MoRTH Section 800 & 900", "RDSO Railway Bridge Overpass Specs"],
    applications: ["Railway Overbridges (ROBs)", "River Bridge Viaducts", "City Flyovers & Elevated Corridors"],
    materials: ["IS 4923 Hollow Sections", "IS 2062 Baseplates"],
    faqs: [
      {
        question: "Are bridge parapet rails hot-dip galvanized or painted?",
        answer: "We supply them fully hot-dip galvanized (minimum 85 microns), with optional high-adhesion safety yellow PU coating for enhanced visual warning."
      }
    ],
    datasheetAvailable: true,
  },

  // 13. 300mm Solar Amber Caution Blinker
  {
    id: "prod-13",
    slug: "300mm-solar-amber-blinker-light",
    name: "300mm Solar Powered Amber Warning Blinker (IP65)",
    categorySlug: "solar-blinkers",
    subcategorySlug: "300mm-solar-amber-blinker",
    shortDesc: "Standalone 300mm polycarbonate flashing yellow signal with 40W monocrystalline solar panel and lithium battery.",
    detailedDesc: "The Indkare 300mm Solar Amber Blinker is an essential visual traffic calming system for hazardous intersections, sharp curves, pedestrian crossings, and expressway toll plazas. Powered by an integrated 40W monocrystalline panel and smart PWM flash controller.",
    isFeatured: true,
    images: {
      main: "/images/products/blinker-300mm-main.webp", // TODO: replace with real product photo
      closeup: "/images/products/blinker-300mm-closeup.webp", // TODO: replace with real product photo
      installed: "/images/products/blinker-installed.webp", // TODO: replace with real product photo
    },
    specifications: [
      { key: "Lens Diameter", value: "300mm UV-stabilized Fresnel polycarbonate lens" },
      { key: "LED Count", value: "120 pcs High-Flux 5mm Amber LEDs (590nm wavelength)" },
      { key: "Luminous Intensity", value: "> 8,000 Candela aggregate output" },
      { key: "Solar PV Panel", value: "40 Watt Monocrystalline module (18V)" },
      { key: "Battery Chemistry", value: "12.8V 18Ah Lithium Ferro Phosphate (LiFePO4)" },
      { key: "Flash Frequency", value: "55 to 60 flashes per minute" },
      { key: "Autonomy", value: "Over 5 consecutive cloudy/monsoon days (120 hours reserve)" },
      { key: "Enclosure", value: "Virgin UV-resistant Polycarbonate / Die-Cast Aluminium (IP65)" },
      { key: "Visibility Range", value: "> 1,000 Metres in clear weather (> 500m in heavy fog)" },
    ],
    standards: ["IRC:93", "MoRTH Section 800", "IP65 Weather Resistance"],
    applications: ["Highway Blackspots & Intersection Approaches", "Toll Booth Diverging Islands", "Construction Diversion Points", "School Zones & Factory Gates"],
    materials: ["Engineering Polycarbonate", "Aluminium Mounting Clamps", "Grade A Solar Cells"],
    faqs: [
      {
        question: "Can the blinker operate continuously 24 hours a day or night-only?",
        answer: "The intelligent controller can be set for 24-hour round-the-clock flashing or automatic dusk-to-dawn operation via internal solar voltage sensing."
      },
      {
        question: "What pole diameter does the mounting bracket accommodate?",
        answer: "Supplied with universal galvanized U-clamp brackets designed to clamp securely onto standard 75mm to 100mm outer diameter steel poles."
      }
    ],
    datasheetAvailable: true,
  },

  // 14. 400mm Solar Red Railway Crossing Blinker
  {
    id: "prod-14",
    slug: "400mm-solar-red-railway-crossing-blinker",
    name: "400mm Solar Red Railway Level Crossing Warning Blinker",
    categorySlug: "solar-blinkers",
    subcategorySlug: "400mm-solar-red-railway-blinker",
    shortDesc: "High-intensity 400mm red solar signal engineered to RDSO guidelines for manned & unmanned railway gates.",
    detailedDesc: "Specially designed for Indian Railway level crossing gates and heavy haulage private rail sidings, this 400mm red flashing beacon produces intense penetrative warning signals visible up to 1.5 km to alert highway drivers of oncoming train movements.",
    isFeatured: true,
    images: {
      main: "/images/products/blinker-400mm-main.webp", // TODO: replace with real product photo
      closeup: "/images/products/blinker-400mm-closeup.webp", // TODO: replace with real product photo
      installed: "/images/products/blinker-installed.webp", // TODO: replace with real product photo
    },
    specifications: [
      { key: "Lens Diameter", value: "400mm High-Transmittance Polycarbonate" },
      { key: "LED Count", value: "180+ High Power Red LEDs (630nm)" },
      { key: "Solar Module", value: "60 Watt Monocrystalline" },
      { key: "Battery", value: "12.8V 30Ah LiFePO4 with smart BMS" },
      { key: "Visibility Distance", value: "> 1,500 Metres" },
      { key: "Housing", value: "Reinforced Polycarbonate with sun hood cowl" },
    ],
    standards: ["RDSO/SPN/199 Railway Signaling", "IRC:93", "IP65 Enclosure"],
    applications: ["Unmanned Railway Level Crossings", "Manned Railway Gate Approaches", "Industrial Freight Rail Corridors"],
    materials: ["UV Polycarbonate", "Powder Coated Steel Sun Hood", "Stainless Steel Hardware"],
    faqs: [
      {
        question: "Is this blinker approved for railway track approaches?",
        answer: "Engineered in strict accordance with RDSO guidelines for optical dispersion, luminous intensity, and failsafe flash autonomy."
      }
    ],
    datasheetAvailable: true,
  },

  // 15. All-in-One Integrated Solar LED Street Light
  {
    id: "prod-15",
    slug: "all-in-one-integrated-solar-led-street-light",
    name: "All-in-One Integrated Solar LED Street Light (40W to 120W)",
    categorySlug: "solar-lights",
    subcategorySlug: "solar-street-lights",
    shortDesc: "Self-contained solar street light with integrated monocrystalline panel, LiFePO4 battery, and microwave radar sensor.",
    detailedDesc: "A complete standalone public lighting fixture integrating high-flux Lumileds LEDs (150 lm/W), monocrystalline solar module, MPPT solar controller, and long-life LiFePO4 battery inside an aerodynamic die-cast aluminium housing.",
    isFeatured: true,
    images: {
      main: "/images/products/solar-street-light-main.webp", // TODO: replace with real product photo
      closeup: "/images/products/solar-street-light-closeup.webp", // TODO: replace with real product photo
      installed: "/images/products/solar-street-light-installed.webp", // TODO: replace with real product photo
    },
    specifications: [
      { key: "LED Power Rating", value: "Available in 40W, 60W, 90W, 120W models" },
      { key: "Luminous Efficacy", value: "> 150 Lumens per Watt" },
      { key: "Solar PV Panel", value: "High-Efficiency Monocrystalline Silicon" },
      { key: "Battery System", value: "Deep Cycle LiFePO4 (2,000+ cycles at 80% DoD)" },
      { key: "Motion Sensor", value: "Intelligent Microwave Radar (12m detection radius)" },
      { key: "Dimming Profile", value: "100% brightness upon motion, dimming to 30% after 30s idle" },
      { key: "Enclosure Rating", value: "IP66 Water & Dust Proof, IK08 Impact Tested" },
    ],
    standards: ["MNRE Specifications", "BIS IS 10322", "IP66 / IK08", "LM79 / LM80 Tested"],
    applications: ["Highway Service Roads & Rest Areas", "Railway Colonies & Station Approaches", "Industrial Warehousing Compounds", "Smart City Municipal Corridors"],
    materials: ["Pressure Die Cast Aluminium (ADC12)", "Tempered Optical Glass"],
    faqs: [
      {
        question: "How does the microwave motion sensor optimize battery life?",
        answer: "The sensor maintains energy-saving 30% ambient illumination when the roadway is clear, instantly ramping up to 100% full illumination when oncoming vehicles or pedestrians are detected."
      }
    ],
    datasheetAvailable: true,
  },

  // 16. Heavy-Duty Rubber Speed Breakers
  {
    id: "prod-16",
    slug: "heavy-duty-rubber-speed-breakers",
    name: "Heavy-Duty Modular Rubber Speed Breaker (40 Tonne Rated)",
    categorySlug: "other-road-railway-safety-products",
    subcategorySlug: "heavy-duty-rubber-speed-breakers",
    shortDesc: "High-density vulcanized virgin rubber speed bumps with embedded reflective cat-eye prisms for 40-tonne axle loads.",
    detailedDesc: "Formulated from compression-moulded vulcanized natural and synthetic rubber compound, Indkare modular speed bumps cushion vehicle suspension while enforcing immediate speed reduction to 15-20 km/h.",
    isFeatured: true,
    images: {
      main: "/images/products/speed-bump-main.webp", // TODO: replace with real product photo
      closeup: "/images/products/speed-bump-closeup.webp", // TODO: replace with real product photo
      installed: "/images/products/speed-bump-installed.webp", // TODO: replace with real product photo
    },
    specifications: [
      { key: "Material", value: "Vulcanized Virgin Rubber + UV Resistant Polymer Blend" },
      { key: "Axle Load Rating", value: "> 40 Metric Tonnes" },
      { key: "Dimensions per Section", value: "500mm (Length) × 350mm (Width) × 50mm / 75mm (Height)" },
      { key: "Colors", value: "Alternate High-Visibility Black and Safety Yellow segments" },
      { key: "Reflectors", value: "6 pcs embedded cat-eye micro-prisms per module" },
      { key: "Fastening", value: "4 heavy-duty steel expansion anchor bolts per segment" },
    ],
    standards: ["IRC:99 (Guidelines on Speed Breakers)", "MoRTH Traffic Calming Standards"],
    applications: ["Toll Plaza Approaches", "Heavy Industrial Plant Gates", "Highway Service Road Exits", "Logistics Hubs & Container Terminals"],
    materials: ["Vulcanized Natural Rubber", "Galvanized Steel Anchor Bolts"],
    faqs: [
      {
        question: "Do these rubber speed bumps tear or dislodge under heavy truck braking?",
        answer: "No. The combination of high-tensile virgin rubber compound and 4 deep-penetrating 12mm expansion anchor bolts resists immense shear stresses without tearing or loosening."
      }
    ],
    datasheetAvailable: true,
  },
];
