import { Plus } from "lucide-react";
import { faqs, site } from "@/content/site";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-ivory py-20 md:py-28 lg:py-36">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow text-champagne-ink">FAQ</p>
            <h2 id="faq-title" className="headline mt-5 text-[clamp(2.25rem,4.4vw,3.75rem)]">
              Good questions.
              <span className="accent-serif block text-navy">Straight answers.</span>
            </h2>
            <p className="mt-6 max-w-sm leading-relaxed text-slate">
              Can&rsquo;t find what you need? Call us at{" "}
              <a href={site.ottawa.phonePrimary.href} data-track="phone_click" data-track-location="faq" className="whitespace-nowrap font-medium text-navy underline underline-offset-4">
                {site.ottawa.phonePrimary.display}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${site.ottawa.email}`} data-track="email_click" data-track-location="faq" className="break-all font-medium text-navy underline underline-offset-4">
                {site.ottawa.email}
              </a>
              .
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-line">
            {faqs.map((f) => (
              <details key={f.q} className="group border-b border-line">
                <summary className="flex items-start justify-between gap-6 py-6 text-left md:py-7">
                  <h3 className="font-display text-lg font-semibold leading-snug tracking-tight md:text-xl">{f.q}</h3>
                  <span
                    aria-hidden
                    className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line transition-transform duration-300 group-open:rotate-45 group-open:border-navy group-open:bg-navy group-open:text-white"
                  >
                    <Plus className="size-4" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 pr-12 leading-relaxed text-slate">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
