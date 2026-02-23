import { BlogCard } from "@/components/blog/BlogCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";
import { getAllBlogPosts } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/schema";

export const metadata = buildMetadata({
  title: "Blog | Leeds Body Contouring",
  description:
    "Treatment guides, FAQs and local Leeds insights for body contouring, fat reduction and skin tightening.",
  path: "/blog"
});

export default async function BlogHubPage() {
  const posts = await getAllBlogPosts();

  return (
    <div className="section">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", item: "/" },
          { name: "Blog", item: "/blog" }
        ])}
      />
      <div className="container space-y-8">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />

        <section className="surface-panel p-6 md:p-8">
          <Badge className="rounded-full border-primary/20 bg-primary/10 text-primary" variant="outline">
            Leeds treatment knowledge hub
          </Badge>
          <h1 className="page-title mt-4">Blog</h1>
          <p className="section-subtitle mt-3 max-w-3xl">
            Treatment education, realistic expectation guides and local Leeds service notes.
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
}
