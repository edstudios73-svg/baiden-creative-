import type { MetadataRoute } from "next";
import { absoluteUrl, site } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  // Only the production domain is indexable. Previews on *.workers.dev also get an X-Robots-Tag: noindex header (next.config.ts).
  const isProduction = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : true;
  return {
    rules: isProduction ? [{ userAgent: "*", allow: "/", disallow: ["/api/"] }] : [{ userAgent: "*", disallow: "/" }],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: site.url,
  };
}
