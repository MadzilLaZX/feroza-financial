import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Feroza Financial collects, uses and protects personal information submitted through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const o = site.ottawa;
  return (
    <LegalPage title="Privacy Policy" updated="Draft, December 2026">
      <p>
        Feroza Financial (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This policy explains what personal
        information we collect through this website, why we collect it, and how we protect it. We handle personal
        information in accordance with the <em>Personal Information Protection and Electronic Documents Act</em> (PIPEDA)
        and other applicable Canadian privacy laws.
      </p>

      <h2>What we collect</h2>
      <p>When you book an appointment online, we collect only what we need to schedule and confirm it:</p>
      <ul>
        <li>your full name, email address and phone number;</li>
        <li>the service you select and your chosen appointment date and time; and</li>
        <li>an optional short message you choose to include.</li>
      </ul>
      <p>
        We do not ask for your Social Insurance Number, banking information, tax documents or health information
        through this website. Please do not include them in your message. Documents needed for your appointment are
        handled in person or through a secure channel we will tell you about.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>to schedule, confirm, reschedule or cancel your appointment;</li>
        <li>to contact you about your appointment and the service you asked about; and</li>
        <li>to keep records required for our business and legal obligations.</li>
      </ul>
      <p>We do not sell your personal information. We do not use it for unrelated marketing without your consent.</p>

      <h2>Service providers</h2>
      <p>
        We use trusted third-party providers to operate this website and our appointment calendar
        [client to confirm: e.g. website host, scheduling/CRM provider]. These providers process information on our
        behalf and may store it outside your province or outside Canada, where it may be subject to the laws of that
        jurisdiction. We require them to protect it appropriately.
      </p>

      <h2>Analytics and cookies</h2>
      <p>
        If enabled, we use website analytics to understand how visitors use the site, for example which pages are viewed
        and whether booking steps are completed. Analytics events do not include your name, email, phone number or
        message. [Client to confirm whether analytics is enabled and whether a cookie consent banner is required.]
      </p>

      <h2>Retention and safeguards</h2>
      <p>
        We keep personal information only as long as needed for the purposes above or as required by law, and protect it
        with physical, organizational and technical safeguards appropriate to its sensitivity. [Client to confirm
        retention periods.]
      </p>

      <h2>Your choices and rights</h2>
      <p>
        You may ask to access or correct the personal information we hold about you, or withdraw your consent (subject to
        legal or contractual restrictions). To make a request, contact us using the details below.
      </p>

      <h2>Contact us</h2>
      <p>
        Privacy questions or requests: {o.email}, {o.phonePrimary.display}, or by mail to {o.street}, {o.locality},{" "}
        {o.region} {o.postalCode}. [Client to name a privacy contact person.] If you are not satisfied with our response,
        you may contact the{" "}
        <a href="https://www.priv.gc.ca/" target="_blank" rel="noopener noreferrer">
          Office of the Privacy Commissioner of Canada
        </a>
        .
      </p>
    </LegalPage>
  );
}
