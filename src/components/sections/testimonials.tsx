import { site } from "@/content/site";

/**
 * Renders only authentic, attributable, client-approved testimonials from
 * site.testimonials. While that list is empty (current state), nothing renders.
 * Ottawa and national reviews are labelled separately.
 */
export function Testimonials() {
  const items = site.testimonials;
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="reviews-title" className="bg-paper py-20 md:py-28">
      <div className="container-x">
        <h2 id="reviews-title" className="headline text-[clamp(2.25rem,4.4vw,3.75rem)]">
          In our clients&rsquo; <span className="accent-serif text-navy">words.</span>
        </h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-2">
          {items.map((t) => (
            <li key={t.quote} className="border-t border-line pt-8">
              <blockquote className="text-xl leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
              <p className="mt-5 text-sm text-slate">
                {t.name} · {t.scope === "ottawa" ? "Ottawa client" : "Feroza Financial client (national)"} · via {t.source}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
