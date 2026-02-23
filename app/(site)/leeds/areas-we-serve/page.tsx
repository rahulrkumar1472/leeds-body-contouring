import Link from "next/link";

import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Areas We Serve | Leeds Body Contouring",
  description:
    "We serve clients across Leeds and nearby areas. Explore local areas and find the right treatment for your goals.",
  path: "/leeds/areas-we-serve"
});

export default function AreasServedPage() {
  return (
    <div className="section">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", item: "/" },
          { name: "Leeds Clinic", item: "/leeds" },
          { name: "Areas We Serve", item: "/leeds/areas-we-serve" }
        ])}
      />
      <div className="container space-y-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Leeds Clinic", href: "/leeds" },
            { label: "Areas We Serve" }
          ]}
        />

        <section className="surface-panel p-6 md:p-8">
          <h1 className="page-title">Areas We Serve</h1>
          <p className="section-subtitle mt-3 max-w-3xl">
            We welcome clients from across Leeds for consultation-led body contouring and skin tightening pathways.
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {siteConfig.areasServed.map((area) => (
            <Card key={area} className="premium-card">
              <CardContent className="flex items-center justify-between p-5">
                <p className="font-medium text-foreground/90">{area}</p>
                <Button asChild variant="outline" size="sm" className="rounded-xl">
                  <Link href="/contact">Enquire</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
