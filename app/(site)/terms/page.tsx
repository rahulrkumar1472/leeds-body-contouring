import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Terms | Leeds Body Contouring",
  description: "Terms and conditions for Leeds Body Contouring.",
  path: "/terms"
});

export default function TermsPage() {
  return (
    <div className="section-padding">
      <article className="container prose-brand">
        <h1>Terms</h1>
        <p>
          By using this website, you agree to use information for general guidance only. Treatment suitability is confirmed in consultation.
        </p>
        <h2>Website information</h2>
        <p>Content is educational and does not replace professional advice.</p>
        <h2>Appointments</h2>
        <p>Appointment availability, session recommendations and pricing are confirmed by the clinic team.</p>
        <h2>Liability</h2>
        <p>Leeds Body Contouring is not liable for decisions made solely from website content without consultation.</p>
      </article>
    </div>
  );
}
