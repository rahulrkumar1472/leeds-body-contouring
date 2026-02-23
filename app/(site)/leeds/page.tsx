import { CheckCircle2, MapPinned, Shield, Sparkles } from "lucide-react";

import { CtaLink } from "@/components/analytics/CtaLink";
import { AreasServed } from "@/components/sections/AreasServed";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { TreatmentCard } from "@/components/treatments/TreatmentCard";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getTreatmentsData } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Leeds Clinic | Leeds Body Contouring (LS11 5HL)",
  description:
    "Visit Leeds Body Contouring at Tunstall Road, Leeds LS11 5HL. Call 0113 323 4896 or WhatsApp us to enquire.",
  path: "/leeds"
});

const trustBullets = [
  {
    icon: CheckCircle2,
    text: "Consultation-led planning for realistic treatment routes"
  },
  {
    icon: Shield,
    text: "Clear guidance, transparent communication and aftercare support"
  },
  {
    icon: MapPinned,
    text: "Convenient Leeds access for city centre and surrounding areas"
  },
  {
    icon: Sparkles,
    text: "Premium, calm clinic experience with tailored recommendations"
  }
];

const faqs = [
  {
    question: "Where is the clinic located?",
    answer: "You can find us at Tunstall Road, Leeds, LS11 5HL."
  },
  {
    question: "How do I book a consultation?",
    answer: "Use WhatsApp or call the clinic team and we will guide you through next steps."
  },
  {
    question: "Do you serve areas outside central Leeds?",
    answer: "Yes, we support clients across Leeds and surrounding neighbourhoods."
  }
];

export default async function LeedsPage() {
  const { categories } = await getTreatmentsData();
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(siteConfig.googleMapsQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  const featuredTreatments = categories
    .flatMap((category) =>
      category.treatments.map((treatment) => ({
        treatment,
        categoryName: category.name,
        categorySlug: category.slug
      }))
    )
    .slice(0, 9);

  return (
    <div className="section">
      <JsonLd data={localBusinessSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", item: "/" },
          { name: "Leeds Clinic", item: "/leeds" }
        ])}
      />
      <div className="container space-y-14">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Leeds Clinic" }
          ]}
        />

        <section className="surface-panel p-6 md:p-8">
          <h1 className="page-title">Leeds Clinic (LS11 5HL)</h1>
          <p className="section-subtitle max-w-3xl">
            Consultation-led body contouring, fat reduction and skin tightening in Leeds,
            with practical advice from first enquiry to treatment planning.
          </p>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.02fr_1fr] lg:items-start">
          <div className="surface-panel p-6 md:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Leeds clinic</p>
            <h2 className="font-[var(--font-heading)] text-3xl font-semibold tracking-tight text-neutral-900 mt-3">
              Visit Leeds Body Contouring
            </h2>
            <p className="section-subtitle max-w-2xl">
              Get clear, consultation-first guidance on treatment suitability and next steps.
            </p>

            <Card className="mt-7 rounded-2xl border-border/70 bg-background/80 shadow-none">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Clinic details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5 text-sm text-muted-foreground">
                <p>{siteConfig.name}</p>
                <p>{siteConfig.address.line1}</p>
                <p>
                  {siteConfig.address.city}, {siteConfig.address.postcode}
                </p>
                <p className="pt-1">
                  <CtaLink
                    href={siteConfig.contact.telHref}
                    ctaType="call"
                    ctaPosition="leeds-phone-text"
                    className="font-medium text-foreground/90 hover:text-primary"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </CtaLink>
                </p>
              </CardContent>
            </Card>

            <ul className="mt-6 grid gap-2.5 text-sm text-muted-foreground md:grid-cols-2">
              {trustBullets.map((item) => (
                <li key={item.text} className="flex items-start gap-2.5 rounded-xl bg-background/75 px-3 py-2">
                  <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild className="rounded-xl">
                <CtaLink href={siteConfig.contact.whatsappHref} ctaType="whatsapp" ctaPosition="leeds-hero">
                  WhatsApp Us
                </CtaLink>
              </Button>
              <Button asChild variant="outline" className="rounded-xl">
                <CtaLink href={siteConfig.contact.telHref} ctaType="call" ctaPosition="leeds-hero">
                  Call Leeds Clinic
                </CtaLink>
              </Button>
            </div>
          </div>

          <Card className="overflow-hidden rounded-2xl border-border/70 bg-card shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Find us in Leeds</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video overflow-hidden rounded-xl border border-border/70">
                <iframe
                  src={mapSrc}
                  className="h-full w-full"
                  title="Leeds Body Contouring map"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-6">
          <h2 className="section-title">How it works</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              "Enquire by WhatsApp or phone with your treatment goals.",
              "Attend your Leeds consultation for personalised recommendations.",
              "Start a tailored plan with clear session and aftercare guidance."
            ].map((item, index) => (
              <Card key={item} className="premium-card h-full">
                <CardContent className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                    Step {index + 1}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div>
            <h2 className="section-title">Treatments available in Leeds</h2>
            <p className="section-subtitle mt-3 max-w-3xl">
              Explore popular clinic services and move to consultation-led advice.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredTreatments.map((item) => (
              <TreatmentCard
                key={item.treatment.slug}
                treatment={item.treatment}
                categoryName={item.categoryName}
                categorySlug={item.categorySlug}
              />
            ))}
          </div>
        </section>

        <AreasServed areas={siteConfig.areasServed} />

        <section>
          <h2 className="section-title mb-6">Leeds clinic FAQs</h2>
          <FAQAccordion faqs={faqs} />
        </section>
      </div>
    </div>
  );
}
