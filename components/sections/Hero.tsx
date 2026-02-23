import Image from "next/image";
import Link from "next/link";

import { CtaLink } from "@/components/analytics/CtaLink";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { heroVideo, siteConfig } from "@/lib/site-config";

type HeroProps = {
  title: string;
  subtitle: string;
};

const jumpLinks = [
  { label: "Treatments", href: "#treatments" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Prices", href: "/prices" },
  { label: "Contact", href: "/contact" }
];

export function Hero({ title, subtitle }: HeroProps) {
  return (
    <section className="section pb-10 md:pb-14">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card shadow-xl">
          <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-foreground/45 via-foreground/35 to-foreground/65" />
          <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-black/35 via-transparent to-transparent" />

          <video
            className="hidden h-[560px] w-full object-cover object-[center_24%] motion-reduce:hidden md:block"
            autoPlay
            loop
            muted
            playsInline
            poster={heroVideo.poster}
            preload="metadata"
          >
            <source src={heroVideo.desktop} type="video/mp4" />
          </video>

          <video
            className="h-[600px] w-full object-cover object-[center_22%] motion-reduce:hidden md:hidden"
            autoPlay
            loop
            muted
            playsInline
            poster={heroVideo.poster}
            preload="metadata"
          >
            <source src={heroVideo.mobile} type="video/mp4" />
          </video>

          <Image
            src={heroVideo.poster}
            alt="Clinic consultation setting in Leeds"
            fill
            className="object-cover object-[center_24%] motion-safe:hidden"
            priority
          />

          <div className="absolute inset-0 z-10 flex items-end md:items-center">
            <div className="w-full p-4 md:p-8">
              <div className="max-w-2xl rounded-2xl border border-white/20 bg-black/30 p-5 backdrop-blur-sm md:p-8">
                <Badge className="mb-4 rounded-full border-white/25 bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-foreground" variant="outline">
                  Leeds clinic: LS11 5HL
                </Badge>

                <h1 className="font-[var(--font-heading)] text-[clamp(2.2rem,6.2vw,3.2rem)] font-semibold leading-tight tracking-tight text-white">
                  {title}
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 md:text-[1.05rem]">
                  {subtitle}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <Button asChild size="lg" className="rounded-xl">
                    <CtaLink href={siteConfig.contact.whatsappHref} ctaType="whatsapp" ctaPosition="hero-primary">
                      WhatsApp Us
                    </CtaLink>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="rounded-xl border-white/35 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                  >
                    <CtaLink href={siteConfig.contact.telHref} ctaType="call" ctaPosition="hero-secondary">
                      Call Leeds Clinic
                    </CtaLink>
                  </Button>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {jumpLinks.map((item) => (
                    <Button
                      key={item.href}
                      asChild
                      variant="ghost"
                      size="sm"
                      className="h-8 rounded-full border border-white/25 bg-white/5 px-3 text-xs text-white hover:bg-white/15 hover:text-white"
                    >
                      <Link href={item.href}>{item.label}</Link>
                    </Button>
                  ))}
                </div>

                <div className="mt-6 rounded-xl border border-white/15 bg-black/20 px-4 py-2">
                  <p className="text-xs text-white/85 md:text-sm">
                    Non-surgical options
                    <span className="mx-2 text-white/35">•</span>
                    Minimal downtime
                    <span className="mx-2 text-white/35">•</span>
                    Consultation-led guidance
                    <span className="mx-2 text-white/35">•</span>
                    Leeds clinic (LS11)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
