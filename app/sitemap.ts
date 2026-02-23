import type { MetadataRoute } from "next";

import { getAllBlogPosts, getAllTreatments } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [treatments, blogPosts] = await Promise.all([getAllTreatments(), getAllBlogPosts()]);

  const staticPages = [
    "",
    "/treatments",
    "/leeds",
    "/leeds/areas-we-serve",
    "/prices",
    "/blog",
    "/faqs",
    "/contact",
    "/privacy",
    "/cookies",
    "/terms"
  ];

  const staticEntries = staticPages.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.8
  }));

  const treatmentEntries = treatments.map((treatment) => ({
    url: `${siteConfig.url}/treatments/${treatment.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7
  }));

  const blogEntries = blogPosts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6
  }));

  return [...staticEntries, ...treatmentEntries, ...blogEntries];
}
