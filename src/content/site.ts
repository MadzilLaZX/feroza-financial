/**
 * Single source of truth for Feroza Financial (Ottawa) business information.
 *
 * Every value here should match what the client has confirmed. Anything marked
 * `verified: false` or `null` is pending client confirmation; see
 * docs/CLIENT-VERIFICATION.md. Components render null fields as nothing (or a
 * neutral "call to confirm") instead of guessing.
 */

export const site = {
  name: "Feroza Financial",
  branchName: "Feroza Financial Ottawa",
  /** Public URL of the deployment. Set NEXT_PUBLIC_SITE_URL per environment. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  isProduction: process.env.SITE_ENV === "production",
  founded: {
    year: 2010,
    city: "Saskatoon",
    province: "Saskatchewan",
    // Source: ferozafinancial.com ("Proudly Serving Canada Since 2010").
    verified: true,
  },
  ottawa: {
    // Source: ferozafinancial.com branch list + Ottawa branch advertisement.
    // The main site lists the locality as "Gloucester"; Canada Post uses "Ottawa".
    street: "Unit A, 1673 Cyrville Road",
    locality: "Ottawa",
    community: "Gloucester",
    region: "ON",
    regionName: "Ontario",
    postalCode: "K1B 3W5",
    country: "CA",
    phonePrimary: { display: "613-255-0472", href: "tel:+16132550472" },
    // Secondary number appears in the Ottawa advertisement only: confirm before production.
    phoneSecondary: { display: "613-255-0478", href: "tel:+16132550478", verified: false },
    email: "ferozaottawa@gmail.com",
    // Ottawa hours have not been published anywhere we could verify.
    // Use the schema.org-style array once confirmed, e.g.
    // [{ days: "Monday to Friday", opens: "10:00", closes: "19:00" }]
    hours: null as null | { days: string; opens: string; closes: string }[],
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent("Unit A, 1673 Cyrville Road, Ottawa, ON K1B 3W5"),
    geo: null as null | { lat: number; lng: number },
    // Shown as location context only. Confirm with the client which areas they serve.
    neighbourhoods: ["Gloucester", "Cyrville", "Ottawa East"],
  },
  timeZone: "America/Toronto",
  /** Free consultations are advertised on ferozafinancial.com and in the Ottawa ad. */
  freeConsultation: { advertised: true, verifiedForOttawa: false },
  /** Ontario insurance licence details. Rendered only when filled in. */
  insuranceLicence: null as null | { holder: string; number: string; regulator: string },
  /** Verified public social profiles only. The existing sites link to "#" placeholders. */
  social: [] as { label: string; href: string }[],
  /** Only authentic, attributable, client-approved testimonials. The section is hidden while empty. */
  testimonials: [] as { quote: string; name: string; scope: "ottawa" | "national"; source: string }[],
} as const;

export type ServiceCategoryId = "tax" | "business" | "insurance";

export type Service = {
  id: string;
  name: string;
  category: ServiceCategoryId;
  summary: string;
  /**
   * "brief": in the client-supplied Ottawa scope.
   * "company": offered elsewhere in the company; not public until confirmed for Ottawa.
   */
  scope: "brief" | "company";
};

export const categories: {
  id: ServiceCategoryId;
  anchor: string;
  title: string;
  short: string;
  lede: string;
}[] = [
  {
    id: "tax",
    anchor: "tax",
    title: "Personal & Corporate Tax",
    short: "Tax",
    lede: "Personal, self-employed and corporate returns, prepared carefully and explained in plain language.",
  },
  {
    id: "business",
    anchor: "business",
    title: "Business Accounting",
    short: "Accounting",
    lede: "Bookkeeping, payroll, GST/HST and registration: the steady work that keeps a business ready for year-end.",
  },
  {
    id: "insurance",
    anchor: "insurance",
    title: "Insurance",
    short: "Insurance",
    lede: "Life, health and travel coverage, including Super Visa and visitor plans for family coming to Canada.",
  },
];

export const services: Service[] = [
  // Tax
  { id: "personal-tax", category: "tax", scope: "brief", name: "Personal tax returns",
    summary: "Annual returns for individuals and families, with credits and deductions reviewed together." },
  { id: "self-employed-tax", category: "tax", scope: "brief", name: "Self-employed tax returns",
    summary: "Business income and expenses organized and reported alongside your personal return." },
  { id: "corporate-tax", category: "tax", scope: "brief", name: "Corporate tax returns",
    summary: "Year-end corporate filings prepared from your books, with clear next steps." },
  { id: "tax-filing-help", category: "tax", scope: "brief", name: "Tax filing assistance",
    summary: "Help with CRA correspondence, missing slips and getting your filing back on track." },
  // Business
  { id: "accounting", category: "business", scope: "brief", name: "Accounting",
    summary: "Financial statements and year-end preparation for owner-managed businesses." },
  { id: "bookkeeping", category: "business", scope: "brief", name: "Bookkeeping",
    summary: "Transactions recorded and reconciled, so your numbers are current when you need them." },
  { id: "payroll", category: "business", scope: "brief", name: "Payroll",
    summary: "Pay runs, remittances and year-end slips handled on schedule." },
  { id: "gst-hst", category: "business", scope: "brief", name: "GST/HST filing",
    summary: "Registration and periodic returns prepared and filed for your reporting period." },
  { id: "corporate-registration", category: "business", scope: "brief", name: "Corporate registration",
    summary: "Support registering or incorporating a new business and setting up its accounts." },
  // Insurance
  { id: "life-insurance", category: "insurance", scope: "brief", name: "Life insurance",
    summary: "Coverage that helps protect the people who depend on your income." },
  { id: "super-visa-insurance", category: "insurance", scope: "brief", name: "Super Visa insurance",
    summary: "Medical coverage for parents and grandparents applying for a Super Visa." },
  { id: "visitor-insurance", category: "insurance", scope: "brief", name: "Visitor insurance",
    summary: "Emergency medical plans for relatives and friends visiting Canada." },
  { id: "travel-insurance", category: "insurance", scope: "brief", name: "Travel insurance",
    summary: "Emergency medical coverage for trips outside your home province or Canada." },
  { id: "health-insurance", category: "insurance", scope: "brief", name: "Health insurance",
    summary: "Plans for costs that provincial coverage does not include." },
  { id: "student-insurance", category: "insurance", scope: "brief", name: "International student insurance",
    summary: "Health and travel plans for international students studying in Canada." },
  // Listed elsewhere in the company, not yet confirmed for Ottawa: kept out of public UI.
  { id: "late-returns", category: "tax", scope: "company", name: "Previous-year and late returns",
    summary: "Catch up on unfiled returns from past years." },
  { id: "cra-review-support", category: "tax", scope: "company", name: "CRA review and reassessment support",
    summary: "Help responding to CRA reviews and reassessments." },
  { id: "notary", category: "business", scope: "company", name: "Notary and commissioner of oaths",
    summary: "Document certification." },
];

export const publicServices = services.filter((s) => s.scope === "brief");
export const servicesIn = (c: ServiceCategoryId) => publicServices.filter((s) => s.category === c);
export const findService = (id: string | null | undefined) =>
  publicServices.find((s) => s.id === id) ?? (id === GENERAL_CONSULTATION.id ? GENERAL_CONSULTATION : undefined);

export const GENERAL_CONSULTATION: Service = {
  id: "general-consultation",
  name: "Not sure yet: general consultation",
  category: "tax",
  scope: "brief",
  summary: "Tell us what is going on and we will point you to the right service.",
};

export const nav = [
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
  { label: "Location", href: "/#location" },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "How do I book a tax appointment?",
    a: "Choose a service and time on our booking page, or call the Ottawa office at 613-255-0472. You will receive a confirmation with the details once your appointment is booked.",
  },
  {
    q: "What documents should I bring?",
    a: "Bring the tax slips and receipts you have received for the year, your most recent notice of assessment if you have one, and photo identification. If anything else is needed for your situation, we will let you know before or during your appointment.",
  },
  {
    q: "Do you prepare personal and corporate tax returns?",
    a: "Yes. We prepare personal returns for individuals and families, as well as corporate returns for incorporated businesses.",
  },
  {
    q: "Can you help self-employed individuals?",
    a: "Yes. We prepare returns that include self-employment income and can help you organize your income and expense records along the way.",
  },
  {
    q: "Do you offer bookkeeping and payroll?",
    a: "Yes. We provide bookkeeping, payroll and GST/HST filing for small businesses and corporations, on an ongoing basis or when you need it.",
  },
  {
    q: "Can you help newcomers file their first Canadian tax return?",
    a: "Yes. Filing your first return in Canada can feel unfamiliar. We will walk you through what is needed for your situation and explain each step.",
  },
  {
    q: "Do you offer Super Visa insurance?",
    a: "Yes. We can help you compare Super Visa and visitor insurance options for parents and grandparents. Eligibility, coverage and price depend on the insurer, the applicant and the policy terms.",
  },
  {
    q: "How much do your services cost?",
    a: "Fees depend on the service and the complexity of your situation. We will explain the cost before any work begins, so there are no surprises.",
  },
  {
    q: "Where is your Ottawa office?",
    a: "We are at Unit A, 1673 Cyrville Road, Ottawa, ON K1B 3W5, in the Gloucester area of Ottawa's east end.",
  },
  {
    q: "Is the initial consultation free?",
    a: "Yes. Feroza Financial offers free initial consultations so you can talk through your needs before deciding on any service.",
  },
];
