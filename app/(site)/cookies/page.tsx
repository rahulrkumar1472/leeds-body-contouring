import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Cookies Policy | Leeds Body Contouring",
  description: "Cookies policy for Leeds Body Contouring.",
  path: "/cookies"
});

export default function CookiesPage() {
  return (
    <div className="section-padding">
      <article className="container prose-brand">
        <h1>Cookies Policy</h1>
        <p>
          This website uses essential cookies to support core functionality and anonymous analytics cookies to improve performance.
        </p>
        <h2>Essential cookies</h2>
        <p>Required for site operation, security and page rendering.</p>
        <h2>Analytics cookies</h2>
        <p>Help us understand traffic trends and improve user journeys.</p>
        <h2>Managing cookies</h2>
        <p>You can manage cookie settings in your browser at any time.</p>
      </article>
    </div>
  );
}
