import Image from "next/image";
import { Navigation, Phone, Mail, Clock } from "lucide-react";
import { ButtonLink } from "@/components/ui";
import { images } from "@/content/images";
import { site } from "@/content/site";

export function Location() {
  const o = site.ottawa;
  return (
    <section id="location" aria-labelledby="location-title" className="bg-paper">
      <div className="grid lg:grid-cols-12">
        <div className="px-5 py-20 md:px-10 md:py-28 lg:col-span-6 lg:px-16 lg:py-32 xl:pl-[max(4rem,calc((100vw-88rem)/2+4rem))]">
          <p className="eyebrow text-champagne-ink">Visit us</p>
          <h2 id="location-title" className="headline reveal mt-5 text-[clamp(2.5rem,5.2vw,4.75rem)]">
            Right here
            <span className="accent-serif block text-navy">in Ottawa.</span>
          </h2>

          <address className="reveal mt-10 not-italic">
            <p className="headline text-2xl md:text-3xl">
              {o.street}
              <span className="block text-slate">
                {o.locality}, {o.region} {o.postalCode}
              </span>
            </p>
            <p className="mt-3 text-slate">
              In {o.community}, Ottawa&rsquo;s east end, convenient for clients across Ottawa East.
            </p>
          </address>

          <ul className="reveal mt-10 divide-y divide-line border-y border-line">
            <li>
              <a href={o.phonePrimary.href} data-track="phone_click" data-track-location="location" className="flex items-center gap-4 py-4 hover:text-navy">
                <Phone aria-hidden className="size-5 text-champagne-ink" strokeWidth={1.75} />
                <span className="font-medium">{o.phonePrimary.display}</span>
                {o.phoneSecondary.verified && <span className="text-slate">or {o.phoneSecondary.display}</span>}
              </a>
            </li>
            <li>
              <a href={`mailto:${o.email}`} data-track="email_click" data-track-location="location" className="flex items-center gap-4 py-4 hover:text-navy">
                <Mail aria-hidden className="size-5 text-champagne-ink" strokeWidth={1.75} />
                <span className="break-all font-medium">{o.email}</span>
              </a>
            </li>
            <li className="flex items-start gap-4 py-4">
              <Clock aria-hidden className="mt-0.5 size-5 shrink-0 text-champagne-ink" strokeWidth={1.75} />
              {o.hours ? (
                <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
                  {o.hours.map((h) => (
                    <div key={h.days} className="contents">
                      <dt className="font-medium">{h.days}</dt>
                      <dd className="text-slate">{h.opens} – {h.closes}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <span>
                  <span className="font-medium">By appointment.</span>{" "}
                  <span className="text-slate">Please call to confirm office hours before visiting.</span>
                </span>
              )}
            </li>
          </ul>

          <div className="reveal mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/book" arrow data-track="appointment_cta_click" data-track-location="location">
              Book an Appointment
            </ButtonLink>
            <a
              href={o.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-track="directions_click"
              data-track-location="location"
              className="btn btn-ghost text-ink"
            >
              <Navigation aria-hidden className="size-4" /> Get directions
              <span className="sr-only">(opens Google Maps in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="relative min-h-[24rem] overflow-hidden lg:col-span-6 lg:min-h-full">
          <Image
            src={images.location.src}
            alt={images.location.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            quality={70}
            className="object-cover object-[70%_center]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-2 md:bottom-10 md:left-10">
            {o.neighbourhoods.slice(0, 3).map((n) => (
              <span key={n} className="rounded-full bg-white/90 px-3.5 py-1.5 text-sm font-medium text-ink backdrop-blur">
                {n}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
