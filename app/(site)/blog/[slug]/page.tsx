import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";

import { TrackPageView } from "@/components/analytics/TrackPageView";
import { BlogTOC } from "@/components/blog/BlogTOC";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { articleSchema, breadcrumbSchema } from "@/lib/seo/schema";

type Params = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const posts = await getAllBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return buildMetadata({
      title: "Blog Post Not Found | Leeds Body Contouring",
      description: "The requested article could not be found.",
      path: `/blog/${slug}`
    });
  }

  return buildMetadata({
    title: `${post.title} | Leeds Body Contouring`,
    description: post.description,
    path: `/blog/${post.slug}`
  });
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const related = (await getAllBlogPosts())
    .filter((item) => item.cluster === post.cluster && item.slug !== post.slug)
    .slice(0, 5);

  const { content } = await compileMDX({
    source: post.content,
    options: {
      parseFrontmatter: false,
      mdxOptions: {
        remarkPlugins: [remarkGfm]
      }
    }
  });

  return (
    <div className="section-padding">
      <JsonLd
        data={articleSchema({
          title: post.title,
          description: post.description,
          slug: post.slug,
          date: post.date
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", item: "/" },
          { name: "Blog", item: "/blog" },
          { name: post.title, item: `/blog/${post.slug}` }
        ])}
      />
      <div className="container grid gap-8 lg:grid-cols-[1.45fr_0.75fr]">
        <TrackPageView eventName="view_blog_post" slug={post.slug} />
        <article>
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.title }
            ]}
          />

          <header className="mt-6 space-y-4">
            <Badge variant="outline" className="rounded-full border-primary/20 bg-primary/5 text-primary">{post.primaryKeyword}</Badge>
            <h1 className="page-title text-balance">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <span>{new Date(post.date).toLocaleDateString("en-GB")}</span>
              <span>•</span>
              <span>{post.readingTime}</span>
            </div>
          </header>

          <div className="prose-brand mt-8">{content}</div>

          <Card className="mt-10 rounded-2xl border border-primary/70 bg-primary text-primary-foreground shadow-md">
            <CardHeader>
              <CardTitle>Need personalised advice?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-primary-foreground/90">
              <p>
                For treatment planning, contact the Leeds clinic team.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="rounded-xl bg-white px-4 py-2 text-sm font-medium text-foreground">
                  Contact us
                </Link>
                <Link href="/leeds/areas-we-serve" className="rounded-xl border border-white/60 px-4 py-2 text-sm font-medium">
                  Areas we serve
                </Link>
              </div>
            </CardContent>
          </Card>
        </article>

        <aside className="space-y-4">
          <BlogTOC
            links={[
              { label: "All blog posts", href: "/blog" },
              { label: "Treatments hub", href: "/treatments" },
              { label: "Contact", href: "/contact" },
              { label: "Areas we serve", href: "/leeds/areas-we-serve" }
            ]}
          />
          <Card className="premium-card">
            <CardHeader>
              <CardTitle className="text-base">Related articles</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              {related.map((item) => (
                <Link key={item.slug} href={`/blog/${item.slug}`} className="block rounded-md px-2 py-1 text-muted-foreground hover:bg-muted hover:text-foreground">
                  {item.title}
                </Link>
              ))}
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
