import type { MetadataRoute } from "next";
import { imageOf, projects } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, images: [`${SITE_URL}/img/dhruvil-480.webp`] },
    { url: `${SITE_URL}/about` },
    ...projects.map((p) => ({ url: `${SITE_URL}/projects/${p.slug}`, images: [`${SITE_URL}${imageOf(p)}-1400.webp`] })),
  ];
}
