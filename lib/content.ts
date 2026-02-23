import fs from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";

import type {
  BlogFrontmatter,
  BlogPostSummary,
  Treatment,
  TreatmentsData
} from "@/lib/types";

const treatmentsPath = path.join(process.cwd(), "content", "treatments", "treatments.json");
const blogDir = path.join(process.cwd(), "content", "blog");

export async function getTreatmentsData(): Promise<TreatmentsData> {
  const raw = await fs.readFile(treatmentsPath, "utf8");
  return JSON.parse(raw) as TreatmentsData;
}

export async function getAllTreatments(): Promise<Treatment[]> {
  const data = await getTreatmentsData();
  return data.categories.flatMap((category) => category.treatments);
}

export async function getTreatmentBySlug(slug: string): Promise<Treatment | undefined> {
  const treatments = await getAllTreatments();
  return treatments.find((treatment) => treatment.slug === slug);
}

export async function getRelatedTreatments(slugs: string[]) {
  const treatments = await getAllTreatments();
  return treatments.filter((treatment) => slugs.includes(treatment.slug));
}

function normalizeBlogFrontmatter(data: Record<string, unknown>): BlogFrontmatter {
  return {
    title: String(data.title || ""),
    slug: String(data.slug || ""),
    description: String(data.description || ""),
    date: String(data.date || data.publishedAt || ""),
    primaryKeyword: String(data.primaryKeyword || ""),
    cluster: String(data.cluster || ""),
    internalLinks: Array.isArray(data.internalLinks)
      ? (data.internalLinks as string[])
      : Array.isArray(data.linksTo)
        ? (data.linksTo as string[])
        : [],
    readingTime: String(data.readingTime || "6 min read")
  };
}

export async function getAllBlogPosts(): Promise<BlogPostSummary[]> {
  const files = await fs.readdir(blogDir);
  const mdxFiles = files.filter((file) => file.endsWith(".mdx"));

  const posts = await Promise.all(
    mdxFiles.map(async (file) => {
      const filePath = path.join(blogDir, file);
      const source = await fs.readFile(filePath, "utf8");
      const { data, content } = matter(source);

      return {
        ...normalizeBlogFrontmatter(data as Record<string, unknown>),
        content
      };
    })
  );

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPostSummary | undefined> {
  const filePath = path.join(blogDir, `${slug}.mdx`);

  try {
    const source = await fs.readFile(filePath, "utf8");
    const { data, content } = matter(source);
    return {
      ...normalizeBlogFrontmatter(data as Record<string, unknown>),
      content
    };
  } catch {
    return undefined;
  }
}

export async function getBlogPostsByCluster(cluster: string, limit = 8) {
  const posts = await getAllBlogPosts();
  return posts.filter((post) => post.cluster === cluster).slice(0, limit);
}

export async function getRelevantBlogPostsForTreatment(input: {
  treatmentSlug: string;
  relatedTreatmentSlugs: string[];
  limit?: number;
}) {
  const { treatmentSlug, relatedTreatmentSlugs, limit = 6 } = input;
  const posts = await getAllBlogPosts();
  const treatmentPath = `/treatments/${treatmentSlug}`;
  const relatedPaths = relatedTreatmentSlugs.map((slug) => `/treatments/${slug}`);

  const ordered = [
    ...posts.filter((post) => post.internalLinks.includes(treatmentPath)),
    ...posts.filter((post) => post.cluster === treatmentSlug),
    ...posts.filter((post) =>
      post.internalLinks.some((link) => relatedPaths.includes(link))
    ),
    ...posts
  ];

  const deduped = ordered.filter(
    (post, index, arr) => arr.findIndex((item) => item.slug === post.slug) === index
  );

  return deduped.slice(0, Math.min(8, Math.max(5, limit)));
}
