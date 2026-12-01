import Image from "next/image";
import { ButtonLink } from "@/components/ui";
import { images } from "@/content/images";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-ivory">
      <div className="container-x grid items-center gap-10 pb-12 pt-8 md:pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-10">
        <div className="lg:col-span-7 lg:pb-6">
          <p className="eyebrow hero-in flex items-center gap-3 text-slate">
            <span aria-hidden className="h-px w-8 bg-champagne-ink" />
            Tax · Accounting · Insurance
          </p>
          <h1
            id="hero-title"
            className="display hero-in mt-6 text-[clamp(3.4rem,10.5vw,6rem)] text-ink lg:whitespace-nowrap lg:text-[min(6.6vw,8rem)]"
          >
            Your finances.
            <span className="accent-serif block text-navy" style={{ fontSize: "1.08em", lineHeight: 0.95 }}>
              Made simple.
            </span>
          </h1>
          <p className="hero-in-2 mt-8 max-w-xl text-lg leading-relaxed text-ink/75 md:text-xl">
            Professional tax, accounting and insurance services for individuals, families and
            businesses in Ottawa.
          </p>
          <div className="hero-in-3 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="/book" arrow data-track="appointment_cta_click" data-track-location="hero">
              Book an Appointment
            </ButtonLink>
            <ButtonLink href="#services" variant="ghost" className="text-ink">
              Explore Our Services
            </ButtonLink>
          </div>
          <p className="hero-in-3 mt-8 flex items-center gap-3 text-sm text-slate">
            <Image src="/brand/mark-navy.png" alt="" width={20} height={20} className="size-5" />
            Established in Canada in {site.founded.year}. Now serving Ottawa from Cyrville Road.
          </p>
        </div>

        <div className="relative lg:col-span-5 lg:-mr-16 xl:-mr-24">
          <div className="hero-in-2 relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] sm:aspect-[16/11] lg:aspect-auto lg:h-[min(76vh,44rem)] lg:min-h-[32rem]">
            <Image
              src={images.hero.src}
              alt={images.hero.alt}
              fill
              preload
              sizes="(min-width: 1024px) 45vw, 100vw"
              quality={80}
              className="object-cover object-[60%_center]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/0 to-ink/0" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white md:p-7">
              <p className="text-sm leading-snug">
                <span className="block font-semibold">Ottawa office</span>
                <span className="text-white/80">
                  {site.ottawa.street}, {site.ottawa.community}
                </span>
              </p>
              {site.freeConsultation.advertised && (
                <p className="shrink-0 rounded-full border border-white/40 px-3 py-1.5 text-xs font-medium backdrop-blur-sm">
                  Free consultations
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
