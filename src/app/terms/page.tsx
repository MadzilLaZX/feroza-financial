import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms that apply to the use of the Feroza Financial website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="Draft, December 2026">
      <p>
        These terms apply to your use of this website, operated by {site.name}. By using the website, you agree to them.
      </p>

      <h2>General information only</h2>
      <p>
        Content on this website is general information about our services. It is not tax, accounting, legal, insurance
        or financial advice for your particular situation, and it does not create a client relationship. Advice is
        provided only after we have discussed your circumstances.
      </p>

      <h2>No guarantees</h2>
      <p>
        We do not guarantee any tax refund, tax savings, insurance approval, premium, coverage outcome or other financial
        result. Tax outcomes depend on your information and on decisions by the Canada Revenue Agency. Insurance coverage
        depends on eligibility, underwriting and the terms, limitations and exclusions of the policy issued by the
        insurer; the policy wording always prevails.
      </p>

      <h2>Appointments</h2>
      <p>
        Booking an appointment online reserves a time to meet with us. Fees, if any, will be explained before work
        begins. [Client to confirm cancellation and rescheduling policy.]
      </p>

      <h2>Accuracy and availability</h2>
      <p>
        We work to keep this website accurate and available, but information may change and the website may occasionally
        be unavailable. Service availability may vary by location.
      </p>

      <h2>Links</h2>
      <p>Links to other websites, such as government resources or maps, are provided for convenience. We are not responsible for their content.</p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent permitted by law, {site.name} is not liable for losses arising from use of, or reliance on, the
        general information on this website.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the Province of Ontario and the federal laws of Canada that apply there.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: {site.ottawa.email} or {site.ottawa.phonePrimary.display}.
      </p>
    </LegalPage>
  );
}
