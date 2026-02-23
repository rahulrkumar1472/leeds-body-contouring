import Link from "next/link";
import {
  Activity,
  Phone,
  Snowflake,
  Sparkles,
  Waves,
  MessageCircle,
  type LucideIcon
} from "lucide-react";

import { CtaLink } from "@/components/analytics/CtaLink";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { siteConfig } from "@/lib/site-config";
import type { Treatment } from "@/lib/types";

type TreatmentCardProps = {
  treatment: Treatment;
  categoryName?: string;
  categorySlug?: string;
};

const categoryIconMap: Record<string, LucideIcon> = {
  "fat-reduction": Snowflake,
  body: Activity,
  face: Sparkles,
  hair: Waves
};

export function TreatmentCard({
  treatment,
  categoryName = "Treatment",
  categorySlug = ""
}: TreatmentCardProps) {
  const Icon = categoryIconMap[categorySlug] || Activity;

  return (
    <Card className="premium-card min-h-[340px] hover:-translate-y-0.5 flex h-full flex-col overflow-hidden">
      <CardHeader className="space-y-4 pb-4">
        <div className="flex items-center justify-between gap-3">
          <Badge
            variant="outline"
            className="rounded-full border-primary/20 bg-primary/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-primary"
          >
            {categoryName}
          </Badge>
          <span className="rounded-full bg-muted p-2 text-primary">
            <Icon className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
        <CardTitle className="text-xl leading-tight tracking-tight text-foreground">
          {treatment.name}
        </CardTitle>
        <CardDescription className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          Consultation-led treatment planning in Leeds with clear guidance on sessions,
          timelines and suitability.
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1 pb-0">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Leeds clinic support for non-surgical body contouring and skin-focused goals.
        </p>
      </CardContent>

      <CardFooter className="mt-6 grid grid-cols-2 gap-2 pt-6">
        <Button asChild variant="outline" className="w-full rounded-xl">
          <Link href={`/treatments/${treatment.slug}`}>View treatment</Link>
        </Button>

        <Dialog>
          <DialogTrigger asChild>
            <Button className="w-full rounded-xl">Enquire</Button>
          </DialogTrigger>
          <DialogContent className="rounded-2xl border-border/70">
            <DialogHeader>
              <DialogTitle className="text-xl">Enquire about {treatment.name}</DialogTitle>
              <DialogDescription>
                Choose your preferred contact route and our Leeds clinic team will help with
                next steps.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-3">
              <Button asChild className="h-11 rounded-xl justify-start">
                <CtaLink
                  href={siteConfig.contact.whatsappHref}
                  ctaType="whatsapp"
                  ctaPosition="treatment-card-dialog"
                  slug={treatment.slug}
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Us
                </CtaLink>
              </Button>
              <Button asChild variant="outline" className="h-11 rounded-xl justify-start">
                <CtaLink
                  href={siteConfig.contact.telHref}
                  ctaType="call"
                  ctaPosition="treatment-card-dialog"
                  slug={treatment.slug}
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Leeds Clinic
                </CtaLink>
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
