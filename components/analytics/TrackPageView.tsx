"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { trackEvent, type AnalyticsEventName } from "@/lib/analytics/events";

type TrackPageViewProps = {
  eventName: AnalyticsEventName;
  slug: string;
};

export function TrackPageView({ eventName, slug }: TrackPageViewProps) {
  const pathname = usePathname();

  useEffect(() => {
    trackEvent(eventName, {
      page_path: pathname,
      slug,
      cta_position: "page_load"
    });
  }, [eventName, pathname, slug]);

  return null;
}
