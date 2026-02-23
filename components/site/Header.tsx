"use client";

import Link from "next/link";
import { Menu, PhoneCall } from "lucide-react";

import { CtaLink } from "@/components/analytics/CtaLink";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from "@/components/ui/sheet";
import { siteConfig } from "@/lib/site-config";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/88 backdrop-blur-xl shadow-[0_10px_22px_-20px_rgba(22,28,35,0.7)]">
      <div className="container flex h-[84px] items-center justify-between gap-4">
        <Link href="/" className="min-w-max">
          <span className="font-[var(--font-heading)] text-2xl font-semibold tracking-tight text-primary md:text-[1.8rem]">
            Leeds Body Contouring
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative text-sm font-medium text-foreground/85 transition-colors hover:text-primary"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 rounded-full bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Button asChild variant="outline" size="sm" className="rounded-xl">
            <CtaLink href={siteConfig.contact.whatsappHref} ctaType="whatsapp" ctaPosition="header-desktop">
              WhatsApp Us
            </CtaLink>
          </Button>
          <Button asChild size="sm" className="rounded-xl">
            <CtaLink href={siteConfig.contact.telHref} ctaType="call" ctaPosition="header-desktop">
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              Call Leeds Clinic
            </CtaLink>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="outline" size="icon" aria-label="Open menu" className="rounded-xl">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent className="border-l border-border/60 bg-background/95 backdrop-blur">
            <SheetHeader>
              <SheetTitle>Leeds Body Contouring</SheetTitle>
            </SheetHeader>
            <div className="mt-8 flex flex-col gap-2.5">
              {siteConfig.nav.map((item) => (
                <Button key={item.href} variant="ghost" asChild className="justify-start rounded-xl text-base">
                  <Link href={item.href}>{item.label}</Link>
                </Button>
              ))}
            </div>
            <div className="mt-8 grid gap-3">
              <Button asChild variant="outline" className="w-full rounded-xl">
                <CtaLink href={siteConfig.contact.whatsappHref} ctaType="whatsapp" ctaPosition="header-mobile-sheet">
                  WhatsApp Us
                </CtaLink>
              </Button>
              <Button asChild className="w-full rounded-xl">
                <CtaLink href={siteConfig.contact.telHref} ctaType="call" ctaPosition="header-mobile-sheet">
                  Call Leeds Clinic
                </CtaLink>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
