import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

const PAGES = ["", "/purpose", "/get-involved", "/programs", "/impact-stories", "/news-media", "/contact-us"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((page) => ({ url: `${SITE.url}${page}`, lastModified: new Date(), changeFrequency: "monthly" }));
}
