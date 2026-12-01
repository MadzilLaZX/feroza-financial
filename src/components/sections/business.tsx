import Image from "next/image";
import { ButtonLink } from "@/components/ui";
import { images } from "@/content/images";
import { servicesIn } from "@/content/site";

export function BusinessSection() {
  const list = [
    ...servicesIn("business"),
    // Corporate tax lives under Tax in the catalogue but belongs in the business story too.
    { id: "corporate-tax", name: "Corporate tax", summary: "Year-end T2 returns prepared from your books, with clear next steps." },
  ];
  return (
    <section id="business" aria-labelledby="business-title" className="on-dark relative overflow-hidden bg-ink py-20 text-white md:py-28 lg:py-36">
      <div className="container-x">
        <p className="eyebrow text-champagne">02 · Business Accounting</p>
        <h2 id="business-title" className="headline reveal mt-6 max-w-6xl text-[clamp(2.5rem,6.4vw,6rem)]">
          Focus on your business.
          <span className="accent-serif block text-champagne">We&rsquo;ll handle the numbers.</span>
        </h2>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          <figure className="lg:col-span-5">
            <div className="reveal-img relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)]">
              <Image
                src={images.business.src}
                alt={images.business.alt}
                fill
                sizes="(min-width: 1024px) 38vw, 100vw"
                quality={70}
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4 text-sm text-mist">
              For sole proprietors, owner-managed businesses and incorporated companies.
            </figcaption>
          </figure>

          <div className="lg:col-span-7">
            <p className="reveal max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
              Good books are not a year-end event. We keep your bookkeeping, payroll and GST/HST
              filings moving through the year, so tax time starts from records that are already in
              order, and you can see where your business stands.
            </p>

            <ul className="mt-12 grid border-t border-line-dark sm:grid-cols-2">
              {list.map((s, i) => (
                <li
                  key={s.id}
                  className={`reveal border-b border-line-dark py-7 sm:pr-8 ${i % 2 === 1 ? "sm:border-l sm:pl-8 sm:pr-0" : ""}`}
                >
                  <h3 className="headline text-xl md:text-2xl">{s.name}</h3>
                  <p className="mt-2 leading-relaxed text-mist">{s.summary}</p>
                </li>
              ))}
            </ul>

            <div className="reveal mt-12 flex flex-col gap-6 rounded-[var(--radius-lg)] bg-ink-2 p-7 md:flex-row md:items-center md:justify-between md:p-9">
              <p className="headline max-w-sm text-2xl">
                Ongoing support or a one-time clean-up.
                <span className="block text-base font-normal tracking-normal text-mist">
                  Tell us where things stand and we will suggest a fit.
                </span>
              </p>
              <ButtonLink
                href="/book?service=bookkeeping"
                variant="light"
                arrow
                data-track="appointment_cta_click"
                data-track-location="business_section"
                data-track-service="bookkeeping"
              >
                Talk about your business
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
