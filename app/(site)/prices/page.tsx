import Link from "next/link";

import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Prices | Leeds Body Contouring",
  description:
    "Pricing guidance for body contouring, fat reduction and skin tightening in Leeds. Enquire for a tailored plan based on your treatment area and goals.",
  path: "/prices"
});

const priceCards = [
  { name: "Fat reduction treatments", from: "from £95" },
  { name: "Skin tightening treatments", from: "from £85" },
  { name: "Facial rejuvenation", from: "from £75" },
  { name: "Laser services", from: "from £60" }
];

export default function PricesPage() {
  return (
    <div className="section">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", item: "/" },
          { name: "Prices", item: "/prices" }
        ])}
      />
      <div className="container space-y-8">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Prices" }]} />

        <section className="surface-panel p-6 md:p-8">
          <h1 className="page-title">Prices</h1>
          <p className="section-subtitle mt-3 max-w-3xl">
            Pricing is shown as guidance only. Final recommendations depend on area, treatment choice and session planning discussed at consultation.
          </p>
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          {priceCards.map((card) => (
            <Card key={card.name} className="premium-card">
              <CardHeader>
                <CardTitle className="text-xl">{card.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex items-end justify-between">
                <p className="text-2xl font-semibold text-primary">{card.from}</p>
                <Button asChild variant="outline" size="sm" className="rounded-xl">
                  <Link href="/contact">Get tailored quote</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="surface-panel p-6 text-sm leading-relaxed text-muted-foreground">
          <p>
            For accurate pricing, message us on WhatsApp or call {siteConfig.contact.phoneDisplay}. We will guide you through likely options and treatment course structure.
          </p>
        </div>
      </div>
    </div>
  );
}
