import { CtaLink } from "@/components/analytics/CtaLink";
import { ContactForm } from "@/components/sections/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, localBusinessSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Contact | Leeds Body Contouring",
  description:
    "Call 0113 323 4896 or WhatsApp Leeds Body Contouring to enquire about services in our Leeds clinic (LS11 5HL).",
  path: "/contact"
});

export default function ContactPage() {
  return (
    <div className="section">
      <JsonLd data={localBusinessSchema()} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", item: "/" },
          { name: "Contact", item: "/contact" }
        ])}
      />
      <div className="container space-y-8">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

        <section className="surface-panel p-6 md:p-8">
          <h1 className="page-title">Contact</h1>
          <p className="section-subtitle mt-3 max-w-3xl">
            Enquire by WhatsApp, phone, or the form below and we will help you plan the right next step.
          </p>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="premium-card p-6">
            <h2 className="font-[var(--font-heading)] text-2xl font-semibold">Clinic details</h2>
            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              <p>{siteConfig.name}</p>
              <p>{siteConfig.address.line1}</p>
              <p>
                {siteConfig.address.city}, {siteConfig.address.postcode}
              </p>
              <p>
                <CtaLink href={siteConfig.contact.telHref} ctaType="call" ctaPosition="contact-details-phone" className="hover:text-primary">
                  {siteConfig.contact.phoneDisplay}
                </CtaLink>
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild className="rounded-xl">
                <CtaLink href={siteConfig.contact.whatsappHref} ctaType="whatsapp" ctaPosition="contact-details-cta">
                  WhatsApp
                </CtaLink>
              </Button>
              <Button asChild variant="outline" className="rounded-xl">
                <CtaLink href={siteConfig.contact.telHref} ctaType="call" ctaPosition="contact-details-cta">
                  Call
                </CtaLink>
              </Button>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </div>
  );
}
