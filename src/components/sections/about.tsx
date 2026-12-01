import Image from "next/image";
import { images } from "@/content/images";
import { site } from "@/content/site";

export function About() {
  const facts = [
    { k: "Established", v: `${site.founded.year}, ${site.founded.city}` },
    { k: "Offices", v: "Saskatoon, Prince Albert and Ottawa" },
    { k: "Ottawa branch", v: `${site.ottawa.community}, ${site.ottawa.locality}` },
    { k: "Practices", v: "Tax, accounting and insurance" },
  ];
  return (
    <section id="about" aria-labelledby="about-title" className="bg-paper py-20 md:py-28 lg:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="eyebrow text-champagne-ink">About Feroza</p>
          <h2 id="about-title" className="headline reveal mt-5 text-[clamp(2.5rem,5.6vw,5rem)]">
            Built on trust.
            <span className="accent-serif block text-navy">Focused on you.</span>
          </h2>
          <div className="reveal mt-10 max-w-2xl space-y-6 text-lg leading-relaxed text-ink/80 md:text-xl">
            <p>
              Feroza Financial began in {site.founded.city}, {site.founded.province}, in{" "}
              {site.founded.year}, with a simple idea: financial help should be clear, approachable
              and within reach for everyday households and growing businesses alike.
            </p>
            <p className="text-slate">
              Today that same approach serves clients in Ottawa from our office on Cyrville Road. We
              take time to understand your situation, explain your options without jargon, and
              treat your information with care.
            </p>
          </div>
          <dl className="reveal mt-12 grid grid-cols-2 gap-x-8 border-t border-line md:grid-cols-4">
            {facts.map((f) => (
              <div key={f.k} className="border-b border-line py-5">
                <dt className="eyebrow text-slate">{f.k}</dt>
                <dd className="mt-2 font-display font-semibold leading-snug">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-5">
          <div className="reveal-img relative aspect-[4/5] overflow-hidden rounded-[var(--radius-lg)] lg:mt-16">
            <Image
              src={images.about.src}
              alt={images.about.alt}
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
              quality={70}
              className="object-cover object-[62%_center]"
            />
          </div>
          <p className="mt-4 text-sm text-slate">Ottawa, Ontario.</p>
        </div>
      </div>
    </section>
  );
}
