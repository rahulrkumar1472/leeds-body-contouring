import Link from "next/link";

import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Thank You | Leeds Body Contouring",
  description: "Thank you for your enquiry. The Leeds clinic team will contact you shortly.",
  path: "/thank-you",
  noindex: true
});

export default function ThankYouPage() {
  return (
    <div className="section-padding">
      <div className="container max-w-3xl rounded-3xl border bg-card p-8 text-center md:p-12">
        <h1 className="font-[var(--font-heading)] text-4xl font-semibold">Thank you</h1>
        <p className="mt-3 text-muted-foreground">
          Your enquiry has been received. Our Leeds clinic team will be in touch as soon as possible.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button asChild variant="outline">
            <Link href="/">Back to home</Link>
          </Button>
          <Button asChild>
            <Link href="/treatments">View treatments</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
