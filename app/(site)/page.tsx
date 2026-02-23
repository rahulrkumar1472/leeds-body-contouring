import Link from "next/link";

import { CtaLink } from "@/components/analytics/CtaLink";
import { AreasServed } from "@/components/sections/AreasServed";
import { ConsultationDialog } from "@/components/sections/ConsultationDialog";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { Hero } from "@/components/sections/Hero";
import { TreatmentsGrid } from "@/components/sections/TreatmentsGrid";
import { TrustRow } from "@/components/sections/TrustRow";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { JsonLd } from "@/components/seo/JsonLd";
import { getTreatmentsData } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Leeds Body Contouring | Non-Surgical Fat Reduction & Skin Tightening in Leeds (LS11)",
  description:
    "Premium non-surgical body contouring in Leeds. Explore fat reduction, skin tightening and face & body treatments. Call 0113 323 4896 or WhatsApp us to enquire.",
  path: "/"
});

const journeyBullets = [
  "Message us on WhatsApp or call to discuss your goals",
  "We guide you to the right option for your concern",
  "Attend in clinic for a face-to-face consultation and treatment plan"
];

const previewFaqs = [
  {
    question: "Do you offer non-surgical options only?",
    answer:
      "Yes. Leeds Body Contouring focuses on non-surgical and minimally invasive treatment pathways."
  },
  {
    question: "How do I know which treatment is right for me?",
    answer:
      "Every enquiry starts with a consultation-led discussion so we can match your goal to a suitable treatment path."
  },
  {
    question: "Where is your clinic based?",
    answer:
      "We are based on Tunstall Road, Leeds, LS11 5HL, with clients travelling from across Leeds and nearby areas."
  }
];

export default async function HomePage() {
  const { categories } = await getTreatmentsData();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", item: "/" }
        ])}
      />
      <Hero
        title="Leeds Body Contouring"
        subtitle="Non-surgical fat reduction, body contouring and skin tightening - delivered in our Leeds clinic (LS11 5HL)."
      />

      <TrustRow />

      <TreatmentsGrid categories={categories} />

      <section id="how-it-works" className="section">
        <div className="container mb-8">
          <h2 className="section-title">Your journey: enquiry to treatment plan</h2>
          <p className="section-subtitle max-w-3xl">
            A premium but straightforward process focused on clear advice and realistic expectations.
          </p>
        </div>
        <div className="container grid gap-6 md:grid-cols-3">
          {journeyBullets.map((item, index) => (
            <Card key={item} className="premium-card h-full bg-card/85">
              <CardContent className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">Step {index + 1}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="container mt-7">
          <ConsultationDialog />
        </div>
      </section>

      <AreasServed areas={siteConfig.areasServed} />

      <section className="section">
        <div className="container">
          <h2 className="section-title">Common questions</h2>
          <p className="section-subtitle mb-8">
            Clear answers before you book. See the full FAQ hub for detailed treatment guidance.
          </p>
          <FAQAccordion faqs={previewFaqs} />
          <Button asChild className="mt-7 rounded-xl">
            <Link href="/faqs">View all FAQs</Link>
          </Button>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container rounded-3xl border border-primary/70 bg-primary px-6 py-11 text-primary-foreground shadow-md md:px-10">
          <h2 className="font-[var(--font-heading)] text-[clamp(1.8rem,4.4vw,2.3rem)] font-semibold tracking-tight">
            Ready to ask a question?
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-primary-foreground/90">
            Speak to the Leeds clinic team for guidance on options, session planning and availability.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="secondary" className="rounded-xl">
              <CtaLink href={siteConfig.contact.whatsappHref} ctaType="whatsapp" ctaPosition="home-final-cta">
                WhatsApp Us
              </CtaLink>
            </Button>
            <Button asChild variant="outline" className="rounded-xl border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10">
              <CtaLink href={siteConfig.contact.telHref} ctaType="call" ctaPosition="home-final-cta">
                Call Leeds Clinic
              </CtaLink>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
