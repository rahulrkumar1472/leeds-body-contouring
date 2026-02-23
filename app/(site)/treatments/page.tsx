import Link from "next/link";

import { TreatmentsGrid } from "@/components/sections/TreatmentsGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getAllBlogPosts, getTreatmentsData } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/schema";

export const metadata = buildMetadata({
  title: "Treatments | Leeds Body Contouring",
  description:
    "Explore our full range of treatments in Leeds including fat reduction, body contouring, skin tightening and facial treatments.",
  path: "/treatments"
});

export default async function TreatmentsPage() {
  const [{ categories }, blogPosts] = await Promise.all([getTreatmentsData(), getAllBlogPosts()]);

  const topByCluster = blogPosts.slice(0, 12);

  return (
    <div className="section">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", item: "/" },
          { name: "Treatments", item: "/treatments" }
        ])}
      />
      <div className="container space-y-14">
        <section className="surface-panel p-6 md:p-8">
          <Badge className="rounded-full border-primary/20 bg-primary/10 text-primary" variant="outline">
            Leeds treatment hub
          </Badge>
          <h1 className="page-title mt-4">Treatments</h1>
          <p className="section-subtitle mt-4 max-w-3xl">
            Explore treatment categories, compare routes and move to a consultation-led plan in Leeds.
          </p>
        </section>

        <Tabs defaultValue={categories[0]?.slug ?? "fat-reduction"}>
          <TabsList className="h-auto flex-wrap justify-start gap-2 rounded-2xl border border-border/70 bg-card p-2">
            {categories.map((category) => (
              <TabsTrigger key={category.slug} value={category.slug} className="rounded-xl px-4">
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>
          {categories.map((category) => (
            <TabsContent key={category.slug} value={category.slug}>
              <TreatmentsGrid categories={[category]} showCategoryHeading={false} showIntro={false} />
            </TabsContent>
          ))}
        </Tabs>

        <section>
          <h2 className="section-title">Treatment guide articles</h2>
          <p className="section-subtitle">
            These articles support decision-making before consultation.
          </p>
          <div className="mt-7 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {topByCluster.map((post) => (
              <Card key={post.slug} className="premium-card flex h-full flex-col">
                <CardHeader>
                  <CardTitle className="text-lg leading-tight tracking-tight">{post.title}</CardTitle>
                </CardHeader>
                <CardContent className="mt-auto space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <p>{post.description}</p>
                  <Button asChild variant="outline" size="sm" className="rounded-xl">
                    <Link href={`/blog/${post.slug}`}>Read article</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
