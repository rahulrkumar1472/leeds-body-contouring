import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Privacy Policy | Leeds Body Contouring",
  description: "Privacy policy for Leeds Body Contouring.",
  path: "/privacy"
});

export default function PrivacyPage() {
  return (
    <div className="section-padding">
      <article className="container prose-brand">
        <h1>Privacy Policy</h1>
        <p>
          Leeds Body Contouring processes personal information to handle enquiries, schedule appointments and provide clinic communications.
        </p>
        <h2>Data we collect</h2>
        <p>Name, contact details and enquiry details submitted through phone, WhatsApp or website forms.</p>
        <h2>How we use your data</h2>
        <p>To respond to enquiries, provide consultation information and manage customer support.</p>
        <h2>Retention</h2>
        <p>Data is retained only as long as required for operational and legal obligations.</p>
        <h2>Your rights</h2>
        <p>You may request access, correction or deletion of personal data by contacting the clinic.</p>
      </article>
    </div>
  );
}
