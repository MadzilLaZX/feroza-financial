import { ButtonLink } from "@/components/ui";

const steps = [
  { t: "Book an appointment.", d: "Pick a service and a time online, or call the office. It takes about a minute." },
  { t: "Discuss your needs.", d: "Meet with us, bring what you have, and ask anything. We will explain what is involved." },
  { t: "Receive professional support.", d: "We prepare, file or arrange what you need and keep you informed along the way." },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="bg-navy py-20 text-white on-dark md:py-24">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="how-title" className="headline text-[clamp(2.25rem,4.4vw,3.75rem)]">
            How it <span className="accent-serif text-champagne">works.</span>
          </h2>
          <ButtonLink href="/book" variant="light" arrow data-track="appointment_cta_click" data-track-location="how_it_works">
            Start with step one
          </ButtonLink>
        </div>
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-0">
          {steps.map((s, i) => (
            <li key={s.t} className="reveal relative md:pr-10 md:[&:not(:first-child)]:pl-10 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:border-white/15">
              <span aria-hidden className="accent-serif block text-7xl leading-none text-white/25 md:text-8xl">
                {i + 1}
              </span>
              <h3 className="headline mt-5 text-2xl">{s.t}</h3>
              <p className="mt-3 max-w-xs leading-relaxed text-white/75">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
