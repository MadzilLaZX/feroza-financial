import Image from "next/image";
import { ButtonLink } from "@/components/ui";
import { images } from "@/content/images";
import { site } from "@/content/site";

export function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="on-dark relative isolate overflow-hidden bg-ink text-white">
      <Image
        src={images.finalCta.src}
        alt=""
        fill
        sizes="100vw"
        quality={70}
        className="-z-10 object-cover object-[center_60%] opacity-80"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/85 via-ink/40 to-ink/10" />
      <div className="container-x flex min-h-[38rem] flex-col justify-end py-20 md:min-h-[46rem] md:py-28">
        <h2 id="cta-title" className="display reveal max-w-4xl text-[clamp(2.75rem,7.4vw,7rem)]">
          A little clarity
          <span className="accent-serif block text-champagne" style={{ fontSize: "1.05em" }}>
            changes everything.
          </span>
        </h2>
        <p className="reveal mt-8 max-w-lg text-lg leading-relaxed text-white/80">
          Book a time that works for you, or call {site.ottawa.phonePrimary.display}. We will take
          it from there.
        </p>
        <div className="reveal mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/book" variant="light" arrow data-track="appointment_cta_click" data-track-location="final_cta">
            Book an Appointment
          </ButtonLink>
          <a href={site.ottawa.phonePrimary.href} data-track="phone_click" data-track-location="final_cta" className="btn btn-ghost">
            Call the Ottawa office
          </a>
        </div>
      </div>
    </section>
  );
}
