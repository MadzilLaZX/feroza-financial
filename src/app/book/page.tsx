import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BookingFlow } from "@/components/booking/booking-flow";
import { getProvider } from "@/lib/booking";
import { categories, publicServices, site, GENERAL_CONSULTATION } from "@/content/site";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Book a tax, accounting, bookkeeping or insurance appointment at Feroza Financial's Ottawa office on Cyrville Road. Choose a service and a time that suits you.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  const provider = getProvider();
  const mode = provider ? provider.mode : "disabled";
  return (
    <>
      <SiteHeader variant="minimal" />
      <main id="main" className="bg-ivory">
        {mode === "demo" && (
          <div role="note" className="border-b border-champagne/60 bg-[#fbf4e4]">
            <p className="container-x py-3 text-center text-sm text-ink">
              <strong className="font-semibold">Demonstration mode.</strong> Available times are simulated and
              nothing you enter is sent to Feroza Financial or stored after the demo.
            </p>
          </div>
        )}
        <div className="container-x pb-24 pt-10 md:pt-16">
          <header className="max-w-3xl">
            <p className="eyebrow text-champagne-ink">Ottawa office · {site.ottawa.street}</p>
            <h1 className="headline mt-4 text-[clamp(2.5rem,6vw,4.75rem)]">
              Book an <span className="accent-serif text-navy">appointment.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate">
              Choose a service, pick a time, and leave your contact details. It takes about a minute.
              Prefer to talk? Call{" "}
              <a href={site.ottawa.phonePrimary.href} data-track="phone_click" data-track-location="booking_intro" className="whitespace-nowrap font-medium text-navy underline underline-offset-4">
                {site.ottawa.phonePrimary.display}
              </a>
              .
            </p>
          </header>
          <Suspense fallback={<div className="skeleton mt-12 h-[28rem] rounded-[var(--radius-lg)]" />}>
            <BookingFlow
              mode={mode}
              categories={categories.map(({ id, title }) => ({ id, title }))}
              services={publicServices.map(({ id, name, category, summary }) => ({ id, name, category, summary }))}
              general={{ id: GENERAL_CONSULTATION.id, name: GENERAL_CONSULTATION.name, summary: GENERAL_CONSULTATION.summary }}
              office={{
                street: site.ottawa.street,
                city: `${site.ottawa.locality}, ${site.ottawa.region} ${site.ottawa.postalCode}`,
                phone: site.ottawa.phonePrimary,
                email: site.ottawa.email,
                mapsUrl: site.ottawa.mapsUrl,
              }}
            />
          </Suspense>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
