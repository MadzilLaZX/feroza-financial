import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { images } from "@/content/images";
import { categories, servicesIn } from "@/content/site";

const tileImage = { tax: images.bentoTax, business: images.bentoBusiness, insurance: images.bentoInsurance };

export function ServicesOverview() {
  const [tax, business, insurance] = categories;
  return (
    <section id="services" aria-labelledby="services-title" className="bg-ivory py-20 md:py-28 lg:py-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="reveal lg:col-span-8">
            <p className="eyebrow text-champagne-ink">What we do</p>
            <h2 id="services-title" className="headline mt-5 text-[clamp(2.5rem,6vw,5.25rem)]">
              Expertise for every
              <span className="accent-serif text-navy"> stage of life.</span>
            </h2>
          </div>
          <p className="reveal max-w-md text-lg leading-relaxed text-slate lg:col-span-4 lg:pb-3">
            Three practices under one roof, so your personal return, your business books and the
            coverage that protects your family can all be handled in one place.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:mt-20 md:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2 lg:gap-5">
          <Tile cat={tax} index="01" className="md:col-span-2 lg:col-span-7 lg:row-span-2" tall />
          <Tile cat={business} index="02" className="lg:col-span-5" />
          <Tile cat={insurance} index="03" className="lg:col-span-5" />
        </div>
      </div>
    </section>
  );
}

function Tile({
  cat,
  index,
  className = "",
  tall = false,
}: {
  cat: (typeof categories)[number];
  index: string;
  className?: string;
  tall?: boolean;
}) {
  const img = tileImage[cat.id];
  const list = servicesIn(cat.id).map((s) => s.name.replace(/ returns?$/i, "").replace(/ insurance$/i, ""));
  return (
    <a
      href={`#${cat.anchor}`}
      className={`reveal group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-[var(--radius-lg)] bg-ink text-white ${
        tall ? "lg:min-h-[44rem]" : "lg:min-h-[21rem]"
      } ${className}`}
    >
      <Image
        src={img.src}
        alt={img.alt}
        fill
        sizes={tall ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 42vw, (min-width: 768px) 50vw, 100vw"}
        quality={70}
        className="-z-10 object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.03]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/5" />
      <div className="flex items-start justify-between p-6 md:p-8">
        <span className="eyebrow text-white/70">{index}</span>
      </div>
      <div className="mt-auto p-6 pt-0 md:p-8 md:pt-0">
        <h3 className={`headline ${tall ? "text-4xl md:text-6xl" : "text-3xl md:text-4xl"}`}>{cat.title}</h3>
        <p className={`mt-3 max-w-md leading-relaxed text-white/80 ${tall ? "md:text-lg" : ""}`}>{cat.lede}</p>
        <div className="mt-6 flex items-end justify-between gap-6 border-t border-white/20 pt-5">
          <p className="text-sm leading-relaxed text-white/70">{list.join(" · ")}</p>
          <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-45">
            <ArrowUpRight aria-hidden className="size-5" />
            <span className="sr-only">Explore {cat.title}</span>
          </span>
        </div>
      </div>
    </a>
  );
}
