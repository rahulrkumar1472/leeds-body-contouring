"use client";

import { usePathname } from "next/navigation";
import type { MouseEvent } from "react";
import type { AnchorHTMLAttributes } from "react";

import { trackEvent } from "@/lib/analytics/events";

type CtaLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  ctaType: "whatsapp" | "call";
  ctaPosition: string;
  slug?: string;
};

export function CtaLink({
  href,
  ctaType,
  ctaPosition,
  slug = "",
  onClick,
  rel,
  ...props
}: CtaLinkProps) {
  const pathname = usePathname();

  const eventName = ctaType === "whatsapp" ? "click_whatsapp" : "click_call";

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    trackEvent(eventName, {
      page_path: pathname,
      slug,
      cta_position: ctaPosition
    });

    onClick?.(event);
  }

  return <a href={href} onClick={handleClick} rel={rel ?? "noopener noreferrer"} {...props} />;
}
