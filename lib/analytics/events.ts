export type AnalyticsEventName =
  | "click_whatsapp"
  | "click_call"
  | "submit_contact_form"
  | "view_treatment_page"
  | "view_blog_post";

export type AnalyticsEventPayload = {
  page_path: string;
  slug: string;
  cta_position: string;
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(name: AnalyticsEventName, payload: AnalyticsEventPayload) {
  if (typeof window === "undefined") {
    return;
  }

  if (!window.gtag) {
    return;
  }

  window.gtag("event", name, payload);
}
