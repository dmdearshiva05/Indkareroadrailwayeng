import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/config/site";
import { PRODUCTS, CATEGORIES } from "@/data/categories";

export async function GET() {
  const baseUrl = SITE_CONFIG.url;

  const productXmlNodes = PRODUCTS.map((p) => `
    <url>
      <loc>${baseUrl}/products/${p.categorySlug}/${p.subcategorySlug}/${p.slug}</loc>
      <image:image>
        <image:loc>${baseUrl}${p.images.main}</image:loc>
        <image:title>${escapeXml(p.name)}</image:title>
        <image:caption>${escapeXml(p.shortDesc)}</image:caption>
      </image:image>
      <image:image>
        <image:loc>${baseUrl}${p.images.closeup}</image:loc>
        <image:title>${escapeXml(p.name)} - Close-up View</image:title>
      </image:image>
    </url>
  `).join("");

  const categoryXmlNodes = CATEGORIES.map((c) => `
    <url>
      <loc>${baseUrl}/products/${c.slug}</loc>
      <image:image>
        <image:loc>${baseUrl}${c.image}</image:loc>
        <image:title>${escapeXml(c.name)}</image:title>
      </image:image>
    </url>
  `).join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  ${categoryXmlNodes}
  ${productXmlNodes}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}

function escapeXml(unsafe: string): string {
  return unsafe.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case "<": return "&lt;";
      case ">": return "&gt;";
      case "&": return "&amp;";
      case "'": return "&apos;";
      case '"': return "&quot;";
      default: return c;
    }
  });
}
