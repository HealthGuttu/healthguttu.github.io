import type { MetadataRoute } from "next";
import { getSiteData, siteUrl } from "@/lib/content";
export const dynamic = "force-static";
export default async function robots(): Promise<MetadataRoute.Robots> {
  const base = siteUrl((await getSiteData()).settings);
  return { rules: [{ userAgent: "*", allow: "/", disallow: [] }], sitemap: `${base}/sitemap.xml` };
}
