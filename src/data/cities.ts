export interface CityHub {
  slug: string;
  name: string;
  state: string;
  regionType: "city" | "state";
  heroTagline: string;
  localInfrastructureContext: string;
  highwaysAndCorridors: string[];
  railAndMetroContext: string;
  supplyAndLogisticsOverview: string;
  recommendedProducts: string[];
  localFaqs: { question: string; answer: string }[];
}

export const CITIES_DATA: CityHub[] = [
  {
    slug: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    regionType: "city",
    heroTagline: "MoRTH & IRC Certified Road Safety & Railway Equipment Supply in Hyderabad",
    localInfrastructureContext: "Hyderabad's rapid infrastructure expansion along the 158 km Nehru Outer Ring Road (ORR), the proposed Regional Ring Road (RRR), and high-density IT corridors demands heavy-duty road safety systems. High vehicular speeds on expressway stretches necessitate MoRTH Section 811 certified W-beam crash barriers and active solar road studs.",
    highwaysAndCorridors: [
      "Nehru Outer Ring Road (ORR 8-Lane)",
      "NH-44 (Hyderabad-Nagpur / Hyderabad-Bengaluru)",
      "NH-65 (Hyderabad-Vijayawada / Hyderabad-Solapur)",
      "Proposed Regional Ring Road (RRR 330 km)",
      "Strategic Road Development Plan (SRDP) Flyovers"
    ],
    railAndMetroContext: "With extensive South Central Railway (SCR) arterial lines and the expanding Hyderabad Metro Rail Phase 2, level crossings and elevated flyover transitions require heavy RDSO-aligned warning blinkers and high-containment bridge parapet railings.",
    supplyAndLogisticsOverview: "Direct road dispatch from our manufacturing and stocking hubs to project sites across Shamshabad, Medchal, Patancheru, Ghatkesar, and ORR entry/exit junctions with complete NABL test certificates.",
    recommendedProducts: [
      "solar-led-aluminum-road-stud-360",
      "hot-dip-galvanized-w-beam-barrier",
      "300mm-solar-amber-blinker-light",
      "trapezoidal-median-marker"
    ],
    localFaqs: [
      {
        question: "How are road studs supplied and delivered to highway projects in Hyderabad?",
        answer: "Indkare supplies factory-dispatched consignments directly to EPC project stores across Hyderabad and ORR logistics hubs with comprehensive test certificates and installation accessories."
      },
      {
        question: "Are your crash barriers compliant with HMDA and NHAI corridor standards?",
        answer: "Yes, our hot-dip galvanized W-beam and Thrie-beam crash barriers strictly adhere to MoRTH Section 811 and IRC:SP:84 specifications mandated by NHAI and state highway authorities."
      }
    ]
  },
  {
    slug: "chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    regionType: "city",
    heroTagline: "Coastal-Grade Galvanized Road Barriers & Railway Safety Systems for Chennai",
    localInfrastructureContext: "Chennai's coastal atmosphere requires superior corrosion-resistant safety infrastructure. Salt-laden marine air accelerates oxidization, making high-zinc-mass (550+ g/m²) galvanized crash barriers and marine-grade ADC12 aluminium solar studs critical along the East Coast Road (ECR), OMR, and Chennai Peripheral Ring Road.",
    highwaysAndCorridors: [
      "East Coast Road (ECR / SH-49)",
      "Old Mahabalipuram Road (OMR Expressway)",
      "NH-48 (Chennai-Bengaluru Highway)",
      "Chennai Outer Ring Road (CORR)",
      "Chennai Peripheral Ring Road (CPRR)"
    ],
    railAndMetroContext: "Southern Railway freight corridors to Chennai Port and Ennore Port, along with the massive Chennai Metro Phase 2 network, require heavy-duty track approach blinkers and impact-tested stanchions.",
    supplyAndLogisticsOverview: "Direct freight logistics serving project locations across Sriperumbudur, Oragadam automotive corridor, Ennore, Guindy, and suburban Tamil Nadu infrastructure corridors.",
    recommendedProducts: [
      "hot-dip-galvanized-w-beam-barrier",
      "solar-led-aluminum-road-stud-360",
      "16m-octagonal-high-mast-light-system",
      "400mm-solar-red-railway-crossing-blinker"
    ],
    localFaqs: [
      {
        question: "Why is high-thickness galvanization essential for crash barriers in Chennai?",
        answer: "Chennai's proximity to the Bay of Bengal causes severe marine salt mist exposure. Our minimum 550 g/m² (85 microns) hot-dip zinc coating ensures 20+ years of barrier protection without rust flaking."
      },
      {
        question: "What solar road studs are best for Chennai rain and coastal humidity?",
        answer: "Our IP68 vacuum-potted aluminium solar road studs withstand heavy monsoons, water immersion on coastal roads, and intense tropical sunlight without optical degradation."
      }
    ]
  },
  {
    slug: "bangalore",
    name: "Bangalore",
    state: "Karnataka",
    regionType: "city",
    heroTagline: "High-Containment Highway Barriers & Intelligent Solar Safety in Bangalore",
    localInfrastructureContext: "The Bengaluru-Mysuru Expressway, Satellite Town Ring Road (STRR), and elevated IT corridors require advanced road safety products to manage high-speed commuter and commercial traffic, prevent median breaches, and reduce low-visibility nighttime collisions.",
    highwaysAndCorridors: [
      "Bengaluru-Mysuru 10-Lane Expressway (NH-275)",
      "Satellite Town Ring Road (STRR / NH-948A)",
      "NH-44 (Bengaluru-Hyderabad / Hosur)",
      "NH-75 (Bengaluru-Mangaluru via Hassan)",
      "NICE Peripheral Road"
    ],
    railAndMetroContext: "South Western Railway (SWR) mainline junctions and Namma Metro multi-phase elevated viaducts utilize specialized bridge parapet railings and flexible polyurethane median delineators.",
    supplyAndLogisticsOverview: "Prompt B2B dispatches catering to EPC contractors working across Nelamangala, Hoskote, Peenya, Electronic City, and surrounding Karnataka highway packages.",
    recommendedProducts: [
      "high-containment-thrie-beam-barrier",
      "solar-led-aluminum-road-stud-360",
      "300mm-solar-amber-blinker-light",
      "trapezoidal-median-marker"
    ],
    localFaqs: [
      {
        question: "Can Indkare supply Thrie-Beam barriers for high-speed expressways near Bangalore?",
        answer: "Yes, we manufacture and supply high-containment Thrie-Beam barriers complying with MoRTH Section 811 and IRC:SP:84 for expressways and bridge approaches."
      },
      {
        question: "How quickly can quotations be provided for Karnataka state highway tenders?",
        answer: "Our technical B2B desk prepares formal tender compliance sheets, bill-of-quantities estimates, and factory-dispatch quotes within 24 business hours."
      }
    ]
  },
  {
    slug: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    regionType: "city",
    heroTagline: "Heavy-Duty Coastal & Elevated Corridor Safety Infrastructure in Mumbai",
    localInfrastructureContext: "Mumbai's mega infrastructure—including the Mumbai Coastal Road, Atal Setu (MTHL), Samruddhi Mahamarg link, and Western Express Highway—demands safety barriers with high kinetic energy absorption and weather-sealed traffic delineators built for torrential monsoon downpours.",
    highwaysAndCorridors: [
      "Mumbai Trans Harbour Link (Atal Setu)",
      "Mumbai Coastal Road Project",
      "Hindu Hrudaysamrat Balasaheb Thackeray Samruddhi Mahamarg",
      "Mumbai-Pune Expressway (NH-48)",
      "Eastern & Western Express Highways"
    ],
    railAndMetroContext: "Central and Western Railway suburban lifelines, coupled with MMRDA's multi-line elevated metro network, require heavy-duty level crossing warning signals and elevated viaduct parapets.",
    supplyAndLogisticsOverview: "Bulk logistics coordination into Navi Mumbai warehousing complexes, Bhiwandi freight hubs, JNPT port proximity, and Greater Mumbai project corridors.",
    recommendedProducts: [
      "hot-dip-galvanized-w-beam-barrier",
      "solar-led-aluminum-road-stud-360",
      "16m-octagonal-high-mast-light-system",
      "flexible-polycarbonate-median-delineator"
    ],
    localFaqs: [
      {
        question: "Are your safety products water-resistant during intense Mumbai monsoon flooding?",
        answer: "Yes, our solar road studs are IP68 vacuum-sealed with solid epoxy potting, functioning reliably even when completely submerged under standing highway runoff."
      }
    ]
  },
  {
    slug: "pune",
    name: "Pune",
    state: "Maharashtra",
    regionType: "city",
    heroTagline: "Industrial Corridor & Expressway Safety Equipment Supply in Pune",
    localInfrastructureContext: "Positioned at the hub of Maharashtra's manufacturing corridors and Western Ghat passes, Pune requires robust highway crash barriers and fog-penetrating solar blinkers for undulating terrains like Khandala-Lonavala ghats, Chakan industrial zones, and the Pune Ring Road.",
    highwaysAndCorridors: [
      "Mumbai-Pune Expressway (NH-48)",
      "Pune-Nashik Highway (NH-60)",
      "Pune-Solapur Highway (NH-65)",
      "Proposed Pune Ring Road",
      "Talegaon-Chakan-Ranjangaon Industrial Corridor"
    ],
    railAndMetroContext: "Pune Metro rail corridors and Central Railway freight links to automobile assembly plants require certified barrier posts and hazard markers.",
    supplyAndLogisticsOverview: "Scheduled road deliveries to MIDC industrial hubs, expressway bypass contractors, and infrastructure sites across Pune and Satara districts.",
    recommendedProducts: [
      "high-containment-thrie-beam-barrier",
      "300mm-solar-amber-blinker-light",
      "solar-led-aluminum-road-stud-360",
      "c-post-crash-barrier-spacers"
    ],
    localFaqs: [
      {
        question: "What safety barriers are recommended for Pune's hilly ghat sections?",
        answer: "We strongly recommend Thrie-Beam crash barriers with reinforced C-posts at reduced 1.33m spacing for tight curves and steep valley drop-offs along ghat corridors."
      }
    ]
  },
  {
    slug: "delhi-ncr",
    name: "Delhi NCR",
    state: "Delhi NCR",
    regionType: "city",
    heroTagline: "Anti-Fog Highway Safety & Certified Road Systems in Delhi NCR",
    localInfrastructureContext: "Delhi NCR's heavy winter smog, coupled with intensive multi-lane traffic on the Eastern and Western Peripheral Expressways and Delhi-Mumbai Expressway, makes active 360° solar road studs and high-lumen solar blinkers mandatory to prevent catastrophic pileups.",
    highwaysAndCorridors: [
      "Delhi-Mumbai Expressway (NE-4)",
      "Eastern Peripheral Expressway (KGP / NE-II)",
      "Western Peripheral Expressway (KMP)",
      "Delhi-Meerut Expressway (NE-3)",
      "Dwarka Expressway (NH-248BB)"
    ],
    railAndMetroContext: "Northern Railway trunk routes and Delhi Metro / NCRTC Namo Bharat RRTS networks require heavy track warning indicators and station perimeter security barriers.",
    supplyAndLogisticsOverview: "Truckload deliveries serving EPC infrastructure projects across Gurugram, Noida, Greater Noida, Faridabad, Ghaziabad, and Sonipat arterial logistics hubs.",
    recommendedProducts: [
      "solar-led-aluminum-road-stud-360",
      "300mm-solar-amber-blinker-light",
      "hot-dip-galvanized-w-beam-barrier",
      "trapezoidal-median-marker"
    ],
    localFaqs: [
      {
        question: "How do Indkare solar road studs perform during dense winter fog in Delhi NCR?",
        answer: "Our solar studs incorporate high-candela Epistar LEDs producing a 1,000-metre piercing beam that cuts through heavy particulate winter smog and zero-visibility fog."
      }
    ]
  },
  {
    slug: "kolkata",
    name: "Kolkata",
    state: "West Bengal",
    regionType: "city",
    heroTagline: "High-Humidity Highway Delineation & Railway Safety in Kolkata",
    localInfrastructureContext: "Kolkata's extensive flyovers, Kona Expressway widening, and NH-19 (Durgapur Expressway) connectivity require corrosion-resistant galvanized crash barriers and heavy rubber speed bumps for port access lanes and freight toll plazas.",
    highwaysAndCorridors: [
      "Durgapur Expressway (NH-19)",
      "Kona Expressway (NH-116B)",
      "NH-16 (Kolkata-Chennai Corridor)",
      "Belghoria Expressway",
      "Vidyasagar Setu approaches"
    ],
    railAndMetroContext: "Eastern and South Eastern Railway zones, alongside Kolkata Metro East-West corridor, utilize Indkare-pattern level crossing caution blinkers and structural stanchions.",
    supplyAndLogisticsOverview: "Reliable logistics delivery catering to contractors across Dankuni, Howrah, Kolkata Metropolitan Area, and Haldia freight corridors.",
    recommendedProducts: [
      "hot-dip-galvanized-w-beam-barrier",
      "400mm-solar-red-railway-crossing-blinker",
      "heavy-duty-rubber-speed-breakers",
      "solar-led-aluminum-road-stud-360"
    ],
    localFaqs: [
      {
        question: "Do you supply heavy rubber speed breakers for container terminal traffic in Kolkata?",
        answer: "Yes, our compression-moulded vulcanized rubber speed bumps are tested for 40-tonne axle loads and resist heavy container trailer stresses."
      }
    ]
  },
  {
    slug: "ahmedabad",
    name: "Ahmedabad",
    state: "Gujarat",
    regionType: "city",
    heroTagline: "Industrial Corridor & Expressway Safety Equipment Supply in Ahmedabad",
    localInfrastructureContext: "Gujarat's premier industrial and logistics corridor, anchored by the Ahmedabad-Vadodara Expressway (NE-1) and Dholera SIR expressway connectivity, demands heavy-duty crash barriers, high-mast towers, and solar street lights for extensive freight transport corridors.",
    highwaysAndCorridors: [
      "Ahmedabad-Vadodara Expressway (NE-1)",
      "Ahmedabad-Dholera Expressway",
      "Sardar Patel Ring Road",
      "NH-47 (Ahmedabad-Rajkot Highway)",
      "NH-48 (Ahmedabad-Surat-Mumbai)"
    ],
    railAndMetroContext: "Western Railway network and the Mumbai-Ahmedabad High-Speed Rail (Bullet Train) corridor construction require certified track perimeter safety and structural parapets.",
    supplyAndLogisticsOverview: "Direct B2B freight dispatches to Sanand, Changodar, Aslali, Naroda, and Dholera industrial packages with comprehensive test certifications.",
    recommendedProducts: [
      "hot-dip-galvanized-w-beam-barrier",
      "16m-octagonal-high-mast-light-system",
      "all-in-one-integrated-solar-led-street-light",
      "solar-led-aluminum-road-stud-360"
    ],
    localFaqs: [
      {
        question: "Can Indkare supply complete high-mast lighting towers for Gujarat toll plazas?",
        answer: "Yes, we supply complete 16m to 30m high mast towers including double-drum motorized winches, trailing cables, lantern carriages, and foundation anchor templates."
      }
    ]
  },
  {
    slug: "karnataka",
    name: "Karnataka",
    state: "Karnataka",
    regionType: "state",
    heroTagline: "Statewide Road & Railway Infrastructure Safety Solutions for Karnataka",
    localInfrastructureContext: "Covering arterial state highways across the Deccan plateau, coastal Karavali, and Western Ghats, Karnataka requires diverse safety systems—from Thrie-beam barriers on ghat curves to solar-powered road studs across unlit rural corridors.",
    highwaysAndCorridors: [
      "NH-48 (Bengaluru-Belagavi-Pune)",
      "NH-66 (Coastal Panvel-Kochi Highway via Mangaluru)",
      "NH-75 (Bengaluru-Mangaluru Shiradi Ghat)",
      "Karnataka State Highways Improvement Project (KSHIP Corridors)"
    ],
    railAndMetroContext: "SWR railway electrification packages and port rail links at New Mangalore Port benefit from RDSO-pattern crossing warning blinkers and retroreflective track signage.",
    supplyAndLogisticsOverview: "Full statewide supply coverage across Bengaluru, Hubballi-Dharwad, Mysuru, Belagavi, Mangaluru, and Kalaburagi.",
    recommendedProducts: [
      "high-containment-thrie-beam-barrier",
      "solar-led-aluminum-road-stud-360",
      "300mm-solar-amber-blinker-light",
      "trapezoidal-median-marker"
    ],
    localFaqs: [
      {
        question: "Do you supply crash barriers for KSHIP and PWD tenders in Karnataka?",
        answer: "Yes, our W-Beam and Thrie-Beam systems conform fully to MoRTH Section 811 and Karnataka PWD technical specifications."
      }
    ]
  },
  {
    slug: "telangana",
    name: "Telangana",
    state: "Telangana",
    regionType: "state",
    heroTagline: "Infrastructure Road Safety & Railway Systems Across Telangana",
    localInfrastructureContext: "Telangana's extensive network of Core Road Network (CRN) corridors, industrial growth nodes, and mining belts in Ramagundam and Singareni requires heavy-duty crash barriers, 40-tonne rubber speed bumps, and active solar safety blinkers.",
    highwaysAndCorridors: [
      "NH-44 (North-South Corridor via Adilabad & Nizamabad)",
      "NH-65 (Hyderabad-Suryapet-Vijayawada)",
      "NH-163 (Hyderabad-Warangal-Bhopalpatnam)",
      "Telangana State Highway R&B Network"
    ],
    railAndMetroContext: "South Central Railway trunk routes and dedicated freight rail sidings in industrial clusters utilize Indkare railway level crossing blinkers and approach signage.",
    supplyAndLogisticsOverview: "Centrally positioned distribution across Warangal, Nizamabad, Karimnagar, Khammam, Mahbubnagar, and Hyderabad capital region.",
    recommendedProducts: [
      "hot-dip-galvanized-w-beam-barrier",
      "solar-led-aluminum-road-stud-360",
      "300mm-solar-amber-blinker-light",
      "all-in-one-integrated-solar-led-street-light"
    ],
    localFaqs: [
      {
        question: "What is the typical dispatch timeline for crash barrier consignments in Telangana?",
        answer: "Standard W-beam profiles and C-posts are dispatched directly from our regional stockyard within 48 to 72 hours of purchase order finalization."
      }
    ]
  },
  {
    slug: "tamil-nadu",
    name: "Tamil Nadu",
    state: "Tamil Nadu",
    regionType: "city",
    heroTagline: "Coastal & Industrial Road Safety Equipment Supply Across Tamil Nadu",
    localInfrastructureContext: "With India's highest density of paved highways and massive industrial automobile and textile clusters, Tamil Nadu requires high-durability road studs, median markers, and crash barriers built to withstand high vehicle volumes and coastal weather.",
    highwaysAndCorridors: [
      "NH-44 (Hosur-Salem-Madurai-Kanyakumari)",
      "NH-544 (Salem-Coimbatore-Kochi)",
      "NH-45 (Chennai-Trichy-Dindigul)",
      "Tamil Nadu Road Sector Project (TNRSP)"
    ],
    railAndMetroContext: "Southern Railway network corridors and industrial container sidings use Indkare level crossing red blinkers and structural bridge safety parapets.",
    supplyAndLogisticsOverview: "Statewide dispatch coverage to Coimbatore, Madurai, Tiruchirappalli, Salem, Tirupur, and coastal logistics nodes.",
    recommendedProducts: [
      "hot-dip-galvanized-w-beam-barrier",
      "solar-led-aluminum-road-stud-360",
      "trapezoidal-median-marker",
      "16m-octagonal-high-mast-light-system"
    ],
    localFaqs: [
      {
        question: "Can Indkare supply road studs certified under IRC:SP:84 for TNRSP projects?",
        answer: "Yes, our road studs are tested by accredited laboratories for compressive load (> 30T) and photometric retroreflectance in line with IRC:SP:84 and ASTM D4280."
      }
    ]
  },
  {
    slug: "maharashtra",
    name: "Maharashtra",
    state: "Maharashtra",
    regionType: "state",
    heroTagline: "Expressway & Mountain Highway Safety Systems Across Maharashtra",
    localInfrastructureContext: "Maharashtra features the highest concentration of high-speed access-controlled expressways and challenging Western Ghat passes in India. Demands supreme containment Thrie-beam barriers, impact-attenuating guard rails, and all-weather solar blinkers.",
    highwaysAndCorridors: [
      "Samruddhi Mahamarg (Mumbai-Nagpur Super Communication Expressway)",
      "Mumbai-Pune Expressway (Yashwantrao Chavan)",
      "NH-48 (Mumbai-Pune-Kolhapur-Bengaluru)",
      "NH-53 (Surat-Nagpur-Kolkata)",
      "Maharashtra Samruddhi Corridor Packages"
    ],
    railAndMetroContext: "Central Railway, Western Railway, and Konkan Railway terrains require heavy rockfall protection parapets, level crossing blinkers, and high-mast yard lighting.",
    supplyAndLogisticsOverview: "Comprehensive logistics coverage across Mumbai MMR, Pune, Nagpur, Nashik, Aurangabad (Chhatrapati Sambhajinagar), and Kolhapur.",
    recommendedProducts: [
      "high-containment-thrie-beam-barrier",
      "hot-dip-galvanized-w-beam-barrier",
      "solar-led-aluminum-road-stud-360",
      "300mm-solar-amber-blinker-light"
    ],
    localFaqs: [
      {
        question: "Are your crash barriers rated for high containment on Samruddhi Mahamarg link roads?",
        answer: "Yes, our Thrie-Beam systems provide H2/H3 high containment ratings suitable for high-speed commercial traffic on expressways and mountain flyovers."
      }
    ]
  },
];
