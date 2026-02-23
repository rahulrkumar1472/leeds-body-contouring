import Link from "next/link";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const labels: Record<string, string> = {
  overview: "Overview",
  "how-it-works": "How It Works",
  benefits: "Benefits",
  "areas-treated": "Areas Treated",
  "results-timeline": "Results Timeline",
  "how-many-sessions": "How Many Sessions",
  pricing: "Pricing",
  "who-is-it-for": "Who Is It For",
  faqs: "FAQs",
  book: "Book"
};

type TreatmentTOCProps = {
  anchors: readonly string[];
};

export function TreatmentTOC({ anchors }: TreatmentTOCProps) {
  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className="text-base">On this page</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        {anchors.map((anchor) => (
          <Link
            key={anchor}
            href={`#${anchor}`}
            className="block rounded-md px-2 py-1 text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            {labels[anchor] ?? anchor}
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
