import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { buildMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, faqSchema } from "@/lib/seo/schema";

export const metadata = buildMetadata({
  title: "FAQs | Leeds Body Contouring",
  description:
    "Frequently asked questions about body contouring, fat reduction, skin tightening, sessions and what to expect in clinic.",
  path: "/faqs"
});

const faqs = [
  {
    question: "Are your treatments surgical?",
    answer: "No. Our Leeds clinic focuses on non-surgical and minimally invasive treatments."
  },
  {
    question: "How do I choose the right treatment?",
    answer:
      "We use a consultation-led process to align your treatment plan with your goals, area and comfort level."
  },
  {
    question: "How soon can I book?",
    answer:
      "Availability changes weekly. WhatsApp or call the clinic team for current appointment slots."
  },
  {
    question: "Do treatment outcomes vary?",
    answer:
      "Yes. Outcomes vary by individual and depend on factors such as treatment area, baseline and adherence to aftercare guidance."
  },
  {
    question: "Can I combine treatments?",
    answer:
      "Combination plans may be suitable for some goals. Your consultation covers what is realistic and appropriate."
  },
  {
    question: "Where are you located?",
    answer: "Tunstall Road, Leeds, LS11 5HL."
  }
];

export default function FaqPage() {
  return (
    <div className="section">
      <JsonLd data={faqSchema(faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", item: "/" },
          { name: "FAQs", item: "/faqs" }
        ])}
      />
      <div className="container space-y-8">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "FAQs" }]} />
        <section className="surface-panel p-6 md:p-8">
          <h1 className="page-title">FAQs</h1>
          <p className="section-subtitle mt-3 max-w-3xl">
            Straightforward answers about treatment options, sessions, timelines and clinic process.
          </p>
        </section>
        <FAQAccordion faqs={faqs} />
      </div>
    </div>
  );
}
