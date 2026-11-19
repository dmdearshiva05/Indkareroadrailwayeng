import React from "react";
import type { Metadata } from "next";
import CityLandingTemplate from "@/components/cities/CityLandingTemplate";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Road Safety Products in Ahmedabad | Certified Manufacturer & Supplier",
  description: "Certified manufacturer and bulk supplier of MoRTH 811 crash barriers, solar road studs, and high mast lights in Ahmedabad, Gujarat. 24h quotation turnaround.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/road-safety-products-in-ahmedabad`,
  },
};

export default function Page() {
  return <CityLandingTemplate citySlug="ahmedabad" />;
}
