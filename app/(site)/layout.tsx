import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { StickyMobileCTA } from "@/components/sections/StickyMobileCTA";
import { JsonLd } from "@/components/seo/JsonLd";
import { localBusinessSchema, organizationSchema, websiteSchema } from "@/lib/seo/schema";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <JsonLd data={organizationSchema()} />
      <JsonLd data={websiteSchema()} />
      <JsonLd data={localBusinessSchema()} />
      <Header />
      <main>{children}</main>
      <Footer />
      <StickyMobileCTA />
    </div>
  );
}
