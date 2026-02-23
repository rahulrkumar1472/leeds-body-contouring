import Link from "next/link";
import { MapPin, Phone } from "lucide-react";

import { CtaLink } from "@/components/analytics/CtaLink";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/lib/site-config";

const footerColumns = {
  Treatments: [
    { label: "All Treatments", href: "/treatments" },
    { label: "Fat Freezing", href: "/treatments/fat-freezing-cryolipolysis" },
    { label: "Aqualyx", href: "/treatments/aqualyx-fat-dissolving-injections" },
    { label: "HIFU", href: "/treatments/hifu-facelift" }
  ],
  "Leeds Clinic": [
    { label: "Clinic Hub", href: "/leeds" },
    { label: "Areas We Serve", href: "/leeds/areas-we-serve" },
    { label: "Prices", href: "/prices" }
  ],
  Help: [
    { label: "FAQs", href: "/faqs" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" }
  ],
  Legal: [
    { label: "Privacy", href: "/privacy" },
    { label: "Cookies", href: "/cookies" },
    { label: "Terms", href: "/terms" }
  ]
};

export function Footer() {
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(siteConfig.googleMapsQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <footer className="mt-24 border-t border-border/60 bg-card/85">
      <div className="soft-divider" />
      <div className="container section pb-10">
        <div className="grid gap-10 lg:grid-cols-[1.45fr_1fr_1fr_1fr_1fr] lg:gap-8">
          <div className="space-y-6">
            <h2 className="font-[var(--font-heading)] text-2xl font-semibold text-primary md:text-[1.9rem]">
              {siteConfig.name}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              {siteConfig.tagline}
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                {siteConfig.address.line1}, {siteConfig.address.city}, {siteConfig.address.postcode}
              </p>
              <p className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
                <CtaLink
                  href={siteConfig.contact.telHref}
                  ctaType="call"
                  ctaPosition="footer-contact-text"
                  className="font-medium text-foreground/90 hover:text-primary"
                >
                  {siteConfig.contact.phoneDisplay}
                </CtaLink>
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline" size="sm" className="rounded-xl">
                <CtaLink href={siteConfig.contact.whatsappHref} ctaType="whatsapp" ctaPosition="footer-cta-row">
                  WhatsApp
                </CtaLink>
              </Button>
              <Button asChild size="sm" className="rounded-xl">
                <CtaLink href={siteConfig.contact.telHref} ctaType="call" ctaPosition="footer-cta-row">
                  Call
                </CtaLink>
              </Button>
            </div>
          </div>

          {Object.entries(footerColumns).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-foreground/70">
                {title}
              </h3>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-border/70 bg-background/60 shadow-sm">
          <iframe
            src={mapSrc}
            title="Leeds Body Contouring map"
            className="h-64 w-full md:h-72"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col gap-3 text-xs leading-relaxed text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>{siteConfig.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
