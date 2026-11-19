import fs from 'fs';
import path from 'path';

const CITIES = [
  { slug: 'hyderabad', name: 'Hyderabad', state: 'Telangana' },
  { slug: 'chennai', name: 'Chennai', state: 'Tamil Nadu' },
  { slug: 'bangalore', name: 'Bangalore', state: 'Karnataka' },
  { slug: 'mumbai', name: 'Mumbai', state: 'Maharashtra' },
  { slug: 'pune', name: 'Pune', state: 'Maharashtra' },
  { slug: 'delhi-ncr', name: 'Delhi NCR', state: 'Delhi NCR' },
  { slug: 'kolkata', name: 'Kolkata', state: 'West Bengal' },
  { slug: 'ahmedabad', name: 'Ahmedabad', state: 'Gujarat' },
  { slug: 'karnataka', name: 'Karnataka', state: 'Karnataka' },
  { slug: 'telangana', name: 'Telangana', state: 'Telangana' },
  { slug: 'tamil-nadu', name: 'Tamil Nadu', state: 'Tamil Nadu' },
  { slug: 'maharashtra', name: 'Maharashtra', state: 'Maharashtra' },
];

for (const city of CITIES) {
  const dir = path.join('src', 'app', `road-safety-products-in-${city.slug}`);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const fileContent = `import React from "react";
import type { Metadata } from "next";
import CityLandingTemplate from "@/components/cities/CityLandingTemplate";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Road Safety Products in ${city.name} | Certified Manufacturer & Supplier",
  description: "Certified manufacturer and bulk supplier of MoRTH 811 crash barriers, solar road studs, and high mast lights in ${city.name}, ${city.state}. 24h quotation turnaround.",
  alternates: {
    canonical: \`\${SITE_CONFIG.url}/road-safety-products-in-${city.slug}\`,
  },
};

export default function Page() {
  return <CityLandingTemplate citySlug="${city.slug}" />;
}
`;

  fs.writeFileSync(path.join(dir, 'page.tsx'), fileContent);
  console.log(`Created city route: src/app/road-safety-products-in-${city.slug}/page.tsx`);
}
