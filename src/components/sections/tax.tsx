import Image from "next/image";
import { ButtonLink } from "@/components/ui";
import { images } from "@/content/images";
import { servicesIn } from "@/content/site";

const bring = [
  "Tax slips you have received (T4, T5, T2202 and others)",
  "Receipts for credits or deductions you plan to claim",
  "Your latest notice of assessment, if you have one",
  "Photo identification",
];

export function TaxSection() {
  const list = servicesIn("tax");
  return (
    <section id="tax" aria-labelledby="tax-title" className="bg-paper py-20 md:py-28 lg:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow text-champagne-ink">01 · Personal &amp; Corporate Tax</p>
            <h2 id="tax-title" className="headline reveal mt-5 text-[clamp(2.5rem,5.4vw,4.75rem)]">
              Tax season.
              <span className="accent-serif block text-navy">Without the stress.</span>
            </h2>
            <p className="reveal mt-7 max-w-md text-lg leading-relaxed text-slate">
              Whether you file as an individual, a family, a sole proprietor or a corporation, we
              prepare your return carefully and walk you through it in plain language, so you
              understand what was filed and why.
            </p>
            <div className="reveal mt-9 flex flex-wrap gap-3">
              <ButtonLink
                href="/book?service=personal-tax"
                arrow
                data-track="appointment_cta_click"
                data-track-location="tax_section"
                data-track-service="personal-tax"
              >
                Book a tax appointment
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="reveal-img relative aspect-[16/10] overflow-hidden rounded-[var(--radius-lg)]">
            <Image
              src={images.tax.src}
              alt={images.tax.alt}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              quality={70}
              className="object-cover object-[60%_40%]"
            />
          </div>

          <ol className="mt-12 border-t border-line">
            {list.map((s, i) => (
              <li key={s.id} className="reveal grid grid-cols-[3rem_1fr] gap-x-4 border-b border-line py-7 md:grid-cols-[4rem_1fr_1.2fr] md:gap-x-8">
                <span className="accent-serif text-2xl text-champagne-ink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="headline text-xl md:text-2xl">{s.name}</h3>
                <p className="col-start-2 mt-2 leading-relaxed text-slate md:col-start-3 md:mt-0">{s.summary}</p>
              </li>
            ))}
          </ol>

          <aside aria-labelledby="bring-title" className="reveal mt-12 grid gap-6 rounded-[var(--radius-lg)] bg-sand p-7 md:grid-cols-[1fr_1.4fr] md:p-10">
            <div>
              <h3 id="bring-title" className="headline text-2xl">Bring what you have.</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-slate">
                Missing something? Come anyway. We will tell you what else your situation needs.
              </p>
            </div>
            <ul className="space-y-3 text-[0.95rem]">
              {bring.map((b) => (
                <li key={b} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-champagne-ink" />
                  {b}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
