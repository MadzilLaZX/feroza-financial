import { site } from "@/content/site";

const items = [
  { big: String(site.founded.year), label: "Established", text: `Founded in ${site.founded.city}, serving Canadians for more than a decade.` },
  { big: "Ottawa", label: "Local office", text: `In ${site.ottawa.community}, in Ottawa's east end, with appointments in person.` },
  { big: "One firm", label: "Personal & business", text: "Personal returns, business books and insurance, all under one roof." },
  ...(site.freeConsultation.advertised
    ? [{ big: "Free", label: "First consultation", text: "Talk through your situation before you commit to anything." }]
    : []),
];

export function Trust() {
  return (
    <section aria-label="Why clients choose Feroza Financial" className="border-y border-line bg-paper">
      <div className="container-x">
        <ul className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {items.map((it, i) => (
            <li
              key={it.label}
              className={`py-8 sm:py-10 lg:px-8 lg:first:pl-0 lg:last:pr-0 ${
                i >= 2 ? "sm:border-t sm:border-line lg:border-t-0" : ""
              } ${i % 2 === 1 ? "sm:pl-8 sm:border-l sm:border-line lg:pl-8" : ""}`}
            >
              <p className="eyebrow text-champagne-ink">{it.label}</p>
              <p className="headline mt-3 text-4xl text-ink md:text-5xl">{it.big}</p>
              <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-slate">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
