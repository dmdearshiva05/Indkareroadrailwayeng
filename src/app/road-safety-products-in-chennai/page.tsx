import React from "react";
import type { Metadata } from "next";
import CityLandingTemplate from "@/components/cities/CityLandingTemplate";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Road Safety Products in Chennai | Certified Manufacturer & Supplier",
  description: "Certified manufacturer and bulk supplier of MoRTH 811 crash barriers, solar road studs, and high mast lights in Chennai, Tamil Nadu. 24h quotation turnaround.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/road-safety-products-in-chennai`,
  },
};

export default function Page() {
  return <CityLandingTemplate citySlug="chennai" />;
}
