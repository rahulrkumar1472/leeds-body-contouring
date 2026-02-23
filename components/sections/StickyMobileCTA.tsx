"use client";

import { CtaLink } from "@/components/analytics/CtaLink";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border/70 bg-background/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur md:hidden">
      <div className="container grid grid-cols-2 gap-2 px-0">
        <Button asChild variant="outline" className="h-11 w-full rounded-xl">
          <CtaLink href={siteConfig.contact.whatsappHref} ctaType="whatsapp" ctaPosition="sticky-mobile">
            WhatsApp
          </CtaLink>
        </Button>
        <Button asChild className="h-11 w-full rounded-xl">
          <CtaLink href={siteConfig.contact.telHref} ctaType="call" ctaPosition="sticky-mobile">
            Call
          </CtaLink>
        </Button>
      </div>
    </div>
  );
}
