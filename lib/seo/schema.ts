import type { FAQItem } from "@/lib/types";
import { absoluteUrl } from "@/lib/seo/metadata";
import { defaultImage, siteConfig } from "@/lib/site-config";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    telephone: siteConfig.contact.phoneDisplay,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: siteConfig.contact.phoneDisplay
      },
      {
        "@type": "ContactPoint",
        contactType: "WhatsApp",
        telephone: siteConfig.contact.whatsappE164
      }
    ],
    sameAs: [siteConfig.contact.whatsappHref]
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.url}/blog?query={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: siteConfig.name,
    image: defaultImage,
    telephone: siteConfig.contact.phoneDisplay,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: siteConfig.contact.phoneDisplay
      },
      {
        "@type": "ContactPoint",
        contactType: "WhatsApp",
        telephone: siteConfig.contact.whatsappE164
      }
    ],
    url: siteConfig.url,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.line1,
      addressLocality: siteConfig.address.city,
      postalCode: siteConfig.address.postcode,
      addressCountry: siteConfig.address.country
    },
    areaServed: siteConfig.areasServed.map((area) => ({ "@type": "City", name: area }))
  };
}

export function breadcrumbSchema(items: { name: string; item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.item)
    }))
  };
}

export function serviceSchema(input: {
  name: string;
  description: string;
  url: string;
  keywords: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: input.name,
    name: `${input.name} in Leeds`,
    description: input.description,
    url: absoluteUrl(input.url),
    provider: {
      "@type": "MedicalBusiness",
      name: siteConfig.name
    },
    areaServed: {
      "@type": "City",
      name: "Leeds"
    },
    keywords: input.keywords.join(", ")
  };
}

export function faqSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}

export function articleSchema(input: {
  title: string;
  description: string;
  slug: string;
  date: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    datePublished: input.date,
    dateModified: input.date,
    author: {
      "@type": "Organization",
      name: siteConfig.name
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name
    },
    mainEntityOfPage: absoluteUrl(`/blog/${input.slug}`)
  };
}
