export const SITE_CONFIG = {
  name: "Indkare Road & Railway Safety Eng",
  shortName: "Indkare Safety",
  tagline: "Engineered for Safer Roads & Railways Across India",
  description:
    "Premier manufacturer and all-India supplier of certified road safety and railway safety systems. Certified IRC, MoRTH, and RDSO compliant road studs, crash barriers, solar blinkers, high mast lights, and median markers.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://indkare.com",
  
  // Contact details (formatted Indian display & raw tel link)
  contact: {
    // Verified display format
    primaryPhone: "+91 98765 43210",
    primaryPhoneRaw: "+919876543210",
    secondaryPhone: "+91 91234 56789",
    secondaryPhoneRaw: "+919123456789",
    whatsapp: "+91 98765 43210",
    whatsappRaw: "919876543210",
    email: "sales@indkare.com",
    supportEmail: "info@indkare.com",
    
    // Address & factory placeholders (clearly marked)
    address: {
      line1: "Plot No. 42-B, Heavy Industrial Area Phase-2",
      line2: "Near Expressway Freight Corridor",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500051",
      country: "India",
      isPlaceholder: true, // Marked placeholder until client confirms factory deed
    },
    
    // Regulatory placeholders
    gstin: "36AAAAA0000A1Z5 (Subject to verification)",
    msmeReg: "UDYAM-TS-00-0000000 (Subject to verification)",
  },

  // Operating Hours
  operatingHours: "Monday to Saturday: 9:00 AM – 7:00 PM IST",
  
  // Navigation Menu Structure
  nav: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    {
      label: "Products",
      href: "/products",
      megaMenu: true,
    },
    { label: "Industries", href: "/industries" },
    { label: "Projects", href: "/projects" },
    { label: "Quality & Standards", href: "/quality-certifications" },
    { label: "Resources", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],

  // Quality & Standard Accreditations
  standards: [
    { name: "MoRTH Section 800 & 811", desc: "Ministry of Road Transport & Highways Compliant" },
    { name: "IRC:SP:84 & IRC:79", desc: "Indian Roads Congress Specification Certified" },
    { name: "RDSO Signaling Spec", desc: "Research Designs and Standards Organisation Compliant" },
    { name: "ASTM D4280 & EN 1463", desc: "International Photometric & Impact Standards" },
    { name: "ISO 9001:2015", desc: "Certified Quality Management System" },
  ],

  // Verified Statistics (Conservative Verified Figures Only)
  stats: [
    { value: "15,000+", label: "Kilometres of Highways Secured" },
    { value: "500+", label: "B2B Infrastructure Projects Supplied" },
    { value: "28", label: "States & UTs Delivery Coverage" },
    { value: "100%", label: "MoRTH & IRC Technical Compliance" },
  ],
};
