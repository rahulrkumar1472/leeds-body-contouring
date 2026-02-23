import { TreatmentCard } from "@/components/treatments/TreatmentCard";
import type { TreatmentCategory } from "@/lib/types";

type TreatmentsGridProps = {
  categories: TreatmentCategory[];
  showCategoryHeading?: boolean;
  showIntro?: boolean;
};

export function TreatmentsGrid({
  categories,
  showCategoryHeading = true,
  showIntro = true
}: TreatmentsGridProps) {
  return (
    <section id="treatments" className="section">
      <div className="container space-y-10">
        {showIntro ? (
          <div>
            <h2 className="section-title">Treatments we offer in Leeds</h2>
            <p className="section-lead mt-3 max-w-3xl">
              Explore fat reduction, skin tightening, face and body options delivered in our Leeds clinic.
            </p>
          </div>
        ) : null}

        {categories.map((category) => (
          <div key={category.slug} className="space-y-6">
            {showCategoryHeading && (
              <h3 className="font-[var(--font-heading)] text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                {category.name}
              </h3>
            )}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {category.treatments.map((treatment) => (
                <TreatmentCard
                  key={treatment.slug}
                  treatment={treatment}
                  categoryName={category.name}
                  categorySlug={category.slug}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
