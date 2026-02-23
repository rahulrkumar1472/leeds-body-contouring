import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type AreasServedProps = {
  areas: readonly string[];
};

export function AreasServed({ areas }: AreasServedProps) {
  return (
    <section className="section">
      <div className="container rounded-3xl border border-border/70 bg-card/85 p-8 shadow-sm md:p-12">
        <h2 className="section-title">Areas we serve around Leeds</h2>
        <p className="section-lead mt-3 max-w-3xl">
          Leeds Body Contouring supports clients across LS postcodes and nearby neighbourhoods.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {areas.map((area) => (
            <Badge key={area} variant="secondary" className="rounded-full border border-border/60 bg-muted/70">
              {area}
            </Badge>
          ))}
        </div>
        <Button asChild className="mt-8 rounded-xl">
          <Link href="/leeds/areas-we-serve">See areas we serve</Link>
        </Button>
      </div>
    </section>
  );
}
