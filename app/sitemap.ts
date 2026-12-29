import type { MetadataRoute } from "next";

import { projects } from "@/data/projects";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/services", "/about", "/contact", "/privacy", "/terms"];
  return [...pages, ...projects.map((project) => `/work/${project.slug}`)].map((path) => ({ url: `${site.url}${path}` }));
}
