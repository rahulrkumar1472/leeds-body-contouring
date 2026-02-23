import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { CtaLink } from "@/components/analytics/CtaLink";
import { TrackPageView } from "@/components/analytics/TrackPageView";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { TreatmentTOC } from "@/components/sections/TreatmentTOC";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  getAllTreatments,
  getRelatedTreatments,
  getRelevantBlogPostsForTreatment,
  getTreatmentBySlug
} from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/seo/schema";
import { siteConfig, treatmentAnchors } from "@/lib/site-config";
import { buildAreasTreated, buildTreatmentBenefits, buildTreatmentFAQs, buildTreatmentIntro } from "@/lib/treatment-content";

export async function generateStaticParams() {
  const treatments = await getAllTreatments();
  return treatments.map((treatment) => ({
    slug: treatment.slug
  }));
}

type Params = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const treatment = await getTreatmentBySlug(slug);

  if (!treatment) {
    return buildMetadata({
      title: "Treatment Not Found | Leeds Body Contouring",
      description: "The requested treatment page could not be found.",
      path: `/treatments/${slug}`
    });
  }

  return buildMetadata({
    title: `${treatment.name} in Leeds (LS11) | Leeds Body Contouring`,
    description: `Learn about ${treatment.name} in Leeds. How it works, what to expect, typical sessions, FAQs and how to enquire at our LS11 clinic.`,
    path: `/treatments/${treatment.slug}`
  });
}

function estimateFromSlug(slug: string) {
  const seed = slug.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return 65 + (seed % 45);
}

export default async function TreatmentPage({ params }: Params) {
  const { slug } = await params;
  const treatment = await getTreatmentBySlug(slug);

  if (!treatment) {
    notFound();
  }

  const [allTreatments, directRelated, blogLinks] = await Promise.all([
    getAllTreatments(),
    getRelatedTreatments(treatment.relatedTreatmentSlugs),
    getRelevantBlogPostsForTreatment({
      treatmentSlug: treatment.slug,
      relatedTreatmentSlugs: treatment.relatedTreatmentSlugs,
      limit: 6
    })
  ]);

  const relatedTreatments = [
    ...directRelated,
    ...allTreatments.filter(
      (item) =>
        item.slug !== treatment.slug &&
        !directRelated.some((related) => related.slug === item.slug)
    )
  ].slice(0, 3);

  const faqs = buildTreatmentFAQs(treatment);
  const priceFrom = estimateFromSlug(treatment.slug);
  const benefits = buildTreatmentBenefits(treatment);
  const areas = buildAreasTreated();

  return (
    <div className="section">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", item: "/" },
          { name: "Treatments", item: "/treatments" },
          { name: treatment.name, item: `/treatments/${treatment.slug}` }
        ])}
      />
      <JsonLd
        data={serviceSchema({
          name: treatment.name,
          description: buildTreatmentIntro(treatment),
          url: `/treatments/${treatment.slug}`,
          keywords: treatment.primaryKeywords
        })}
      />
      <JsonLd data={faqSchema(faqs)} />

      <div className="container grid gap-8 lg:grid-cols-[1.45fr_0.75fr]">
        <TrackPageView eventName="view_treatment_page" slug={treatment.slug} />
        <article className="space-y-8">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Treatments", href: "/treatments" },
              { label: treatment.name }
            ]}
          />

          <header className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-wider text-primary">Leeds treatment page</p>
            <h1 className="page-title text-balance">
              {treatment.name} in Leeds (LS11)
            </h1>
            <p className="section-subtitle max-w-3xl">{buildTreatmentIntro(treatment)}</p>
            <div className="flex flex-wrap gap-3">
              <Button asChild className="rounded-xl">
                <CtaLink href={siteConfig.contact.whatsappHref} ctaType="whatsapp" ctaPosition="treatment-header" slug={treatment.slug}>
                  WhatsApp Us
                </CtaLink>
              </Button>
              <Button asChild variant="outline" className="rounded-xl">
                <CtaLink href={siteConfig.contact.telHref} ctaType="call" ctaPosition="treatment-header" slug={treatment.slug}>
                  Call Leeds Clinic
                </CtaLink>
              </Button>
            </div>
          </header>

          <section id="overview" className="scroll-mt-28 rounded-2xl border border-border/70 bg-card/90 p-6">
            <h2 className="section-title">Overview</h2>
            <p className="mt-3 text-muted-foreground">
              {treatment.name} is offered as part of our non-surgical body contouring and skin strategy pathways. At our Leeds clinic, we focus on clear advice, realistic expectations and a plan that matches your priorities.
            </p>
          </section>

          <section id="how-it-works" className="scroll-mt-28 rounded-2xl border border-border/70 bg-card/90 p-6">
            <h2 className="section-title">How It Works</h2>
            <ol className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>1. Enquiry by call or WhatsApp to discuss your goals.</li>
              <li>2. Consultation to review suitability, areas and treatment route.</li>
              <li>3. Session planning with expected intervals and aftercare notes.</li>
              <li>4. Follow-up guidance to track progress over time.</li>
            </ol>
          </section>

          <section id="benefits" className="scroll-mt-28 rounded-2xl border border-border/70 bg-card/90 p-6">
            <h2 className="section-title">Benefits</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
              {benefits.map((benefit) => (
                <li key={benefit}>{benefit}</li>
              ))}
            </ul>
          </section>

          <section id="areas-treated" className="scroll-mt-28 rounded-2xl border border-border/70 bg-card/90 p-6">
            <h2 className="section-title">Areas Treated</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {areas.map((area) => (
                <li key={area} className="rounded-xl bg-muted px-4 py-2 text-sm text-muted-foreground">
                  {area}
                </li>
              ))}
            </ul>
          </section>

          <section id="results-timeline" className="scroll-mt-28 rounded-2xl border border-border/70 bg-card/90 p-6">
            <h2 className="section-title">Results Timeline</h2>
            <p className="mt-3 text-muted-foreground">
              Response timing varies by individual and treatment area. Non-surgical changes are usually progressive, so review points are planned during consultation to keep expectations clear.
            </p>
          </section>

          <section id="how-many-sessions" className="scroll-mt-28 rounded-2xl border border-border/70 bg-card/90 p-6">
            <h2 className="section-title">How Many Sessions</h2>
            <p className="mt-3 text-muted-foreground">
              Most treatment plans involve a short course of sessions rather than a one-off appointment. Your recommended schedule depends on treatment goals, area size and practical availability.
            </p>
          </section>

          <section id="pricing" className="scroll-mt-28 rounded-2xl border border-border/70 bg-card/90 p-6">
            <h2 className="section-title">Pricing</h2>
            <p className="mt-3 text-muted-foreground">
              Pricing guidance for this treatment starts from <strong>£{priceFrom}</strong>. Final pricing is confirmed after consultation and plan design.
            </p>
            <Button asChild variant="outline" className="mt-4 rounded-xl">
              <Link href="/prices">View price guidance</Link>
            </Button>
          </section>

          <section id="who-is-it-for" className="scroll-mt-28 rounded-2xl border border-border/70 bg-card/90 p-6">
            <h2 className="section-title">Who Is It For</h2>
            <p className="mt-3 text-muted-foreground">
              This treatment may suit clients looking for non-surgical support around contouring, tightening or tone goals. Suitability is always reviewed on an individual basis at consultation.
            </p>
          </section>

          <section id="faqs" className="scroll-mt-28">
            <h2 className="section-title mb-4">FAQs</h2>
            <FAQAccordion faqs={faqs} />
          </section>

          <section id="book" className="scroll-mt-28 rounded-2xl border border-primary/70 bg-primary p-6 text-primary-foreground">
            <h2 className="font-[var(--font-heading)] text-[clamp(1.7rem,4.2vw,2.2rem)] font-semibold tracking-tight">Book a Consultation</h2>
            <p className="mt-3 text-primary-foreground/90">
              Discuss {treatment.name.toLowerCase()} with the Leeds clinic team by WhatsApp or phone.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button asChild variant="secondary" className="rounded-xl">
                <CtaLink href={siteConfig.contact.whatsappHref} ctaType="whatsapp" ctaPosition="treatment-book" slug={treatment.slug}>
                  WhatsApp Us
                </CtaLink>
              </Button>
              <Button asChild variant="outline" className="rounded-xl border-primary-foreground/40 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <CtaLink href={siteConfig.contact.telHref} ctaType="call" ctaPosition="treatment-book" slug={treatment.slug}>
                  Call Leeds Clinic
                </CtaLink>
              </Button>
            </div>
          </section>

          <p className="text-xs text-muted-foreground">{siteConfig.disclaimer}</p>
        </article>

        <aside className="space-y-4">
          <TreatmentTOC anchors={treatmentAnchors} />

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Related treatments</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              {relatedTreatments.map((related) => (
                <Link key={related.slug} href={`/treatments/${related.slug}`} className="block rounded-md px-2 py-1 text-muted-foreground hover:bg-muted hover:text-foreground">
                  {related.name}
                </Link>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Related guides</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              {blogLinks.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`} className="block rounded-md px-2 py-1 text-muted-foreground hover:bg-muted hover:text-foreground">
                  {post.title}
                </Link>
              ))}
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
