import { Card, CardContent } from "@/components/ui/card";
import { Clock3, MapPin, ShieldCheck, Stethoscope } from "lucide-react";

const trustItems = [
  {
    label: "Non-surgical options",
    icon: Stethoscope
  },
  {
    label: "Minimal downtime",
    icon: Clock3
  },
  {
    label: "Consultation-led guidance",
    icon: ShieldCheck
  },
  {
    label: "Leeds clinic (LS11)",
    icon: MapPin
  }
];

export function TrustRow() {
  return (
    <section className="pb-8 md:pb-12">
      <div className="container grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {trustItems.map((item) => (
          <Card key={item.label} className="premium-card h-full">
            <CardContent className="flex h-full items-center gap-3 p-4 md:p-5">
              <span className="rounded-full bg-primary/10 p-2 text-primary">
                <item.icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <p className="text-sm font-medium leading-snug text-foreground/90">{item.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
