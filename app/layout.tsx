import type { Metadata } from "next";

import "@/app/globals.css";
import { GA4Scripts } from "@/components/analytics/GA4Scripts";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Leeds Body Contouring | Non-Surgical Fat Reduction & Skin Tightening in Leeds (LS11)",
  description:
    "Premium non-surgical body contouring in Leeds. Explore fat reduction, skin tightening and face & body treatments.",
  path: "/"
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <body className="font-[var(--font-body)]">
        <GA4Scripts />
        {children}
      </body>
    </html>
  );
}
