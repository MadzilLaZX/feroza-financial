import Image from "next/image";
import { ButtonLink } from "@/components/ui";
import { images } from "@/content/images";
import { servicesIn, site } from "@/content/site";

export function InsuranceSection() {
  const list = servicesIn("insurance");
  return (
    <section id="insurance" aria-labelledby="insurance-title" className="bg-sand">
      <div className="grid lg:grid-cols-2">
        <div className="reveal-img relative min-h-[22rem] overflow-hidden sm:min-h-[30rem] lg:min-h-full">
          <Image
            src={images.insurance.src}
            alt={images.insurance.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            quality={70}
            className="object-cover object-[62%_center]"
          />
        </div>

        <div className="px-5 py-20 md:px-10 md:py-28 lg:px-16 lg:py-36 xl:px-24">
          <p className="eyebrow text-champagne-ink">03 · Insurance</p>
          <h2 id="insurance-title" className="headline reveal mt-5 text-[clamp(2.5rem,5.2vw,4.75rem)]">
            Protect what
            <span className="accent-serif text-navy"> matters most.</span>
          </h2>
          <p className="reveal mt-7 max-w-lg text-lg leading-relaxed text-slate">
            From life insurance for your family to medical coverage for parents visiting from
            abroad, we explain your options in plain language and help you compare plans that suit
            your situation.
          </p>

          <ul className="reveal mt-10 grid border-t border-ink/15 sm:grid-cols-2">
            {list.map((s) => (
              <li key={s.id} className="border-b border-ink/15 py-5 sm:odd:pr-6 sm:even:pl-6">
                <h3 className="font-display text-lg font-semibold tracking-tight">{s.name}</h3>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-slate">{s.summary}</p>
              </li>
            ))}
          </ul>

          <div className="reveal mt-10 border-l-2 border-champagne-ink pl-5">
            <h3 className="font-display font-semibold">Bringing parents or grandparents to Canada?</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-slate">
              Super Visa applicants must meet the medical insurance requirements set by Immigration,
              Refugees and Citizenship Canada (IRCC). We can help you compare plans before you apply.
            </p>
          </div>

          <div className="reveal mt-10">
            <ButtonLink
              href="/book?service=super-visa-insurance"
              arrow
              data-track="appointment_cta_click"
              data-track-location="insurance_section"
              data-track-service="super-visa-insurance"
            >
              Book an insurance consultation
            </ButtonLink>
          </div>

          <p className="mt-10 max-w-lg text-xs leading-relaxed text-slate">
            Coverage depends on eligibility, underwriting, policy terms, limitations and exclusions,
            and the policy wording always prevails. Information on this website is general and is
            not an offer of insurance.
            {site.insuranceLicence &&
              ` Insurance is provided by ${site.insuranceLicence.holder}, licensed by ${site.insuranceLicence.regulator} (licence ${site.insuranceLicence.number}).`}
          </p>
        </div>
      </div>
    </section>
  );
}
