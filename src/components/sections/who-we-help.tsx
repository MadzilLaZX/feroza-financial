import Image from "next/image";
import { images, type ImageKey } from "@/content/images";

const audiences: { title: string; need: string; how: string; services: string[]; img: ImageKey }[] = [
  {
    title: "Individuals & families",
    need: "Several slips, a few dependants, and a return you want done right the first time.",
    how: "Personal returns prepared together with your household's credits in view, plus life and health coverage when you need it.",
    services: ["Personal tax", "Life insurance", "Health insurance"],
    img: "whoFamilies",
  },
  {
    title: "Students & newcomers",
    need: "A first Canadian return, an unfamiliar system, and family visiting from abroad.",
    how: "Patient help with your first filings, international student coverage, and Super Visa or visitor plans for relatives.",
    services: ["Personal tax", "Student insurance", "Super Visa"],
    img: "whoStudents",
  },
  {
    title: "Self-employed professionals",
    need: "Business income on a personal return, and expenses scattered across accounts.",
    how: "Self-employed returns, organized records and GST/HST filing once your sales require it.",
    services: ["Self-employed tax", "Bookkeeping", "GST/HST"],
    img: "whoSelfEmployed",
  },
  {
    title: "Small business owners",
    need: "Payroll to run, remittances to make, and no time to keep the books current.",
    how: "Ongoing bookkeeping and payroll, and support registering the business when you are ready to grow.",
    services: ["Bookkeeping", "Payroll", "Registration"],
    img: "whoSmallBusiness",
  },
  {
    title: "Corporations",
    need: "Year-end statements, a T2 return, and filings that have to line up.",
    how: "Accounting, corporate tax returns and GST/HST handled together, from the same set of books.",
    services: ["Accounting", "Corporate tax", "GST/HST"],
    img: "whoCorporations",
  },
];

export function WhoWeHelp() {
  return (
    <section aria-labelledby="who-title" className="bg-ivory py-20 md:py-28 lg:py-36">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12">
          <p className="eyebrow text-champagne-ink lg:col-span-4 lg:pt-4">Who we help</p>
          <h2 id="who-title" className="headline reveal text-[clamp(2.25rem,4.8vw,4.25rem)] lg:col-span-8">
            Different lives. Different paperwork.
            <span className="accent-serif text-navy"> One place to start.</span>
          </h2>
        </div>

        <ul className="mt-14 border-t border-line md:mt-20">
          {audiences.map((a, i) => {
            const img = images[a.img];
            return (
              <li
                key={a.title}
                className="reveal grid gap-5 border-b border-line py-8 md:grid-cols-12 md:items-center md:gap-8 md:py-10"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-md)] md:order-last md:col-span-3 md:aspect-[4/3]">
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 768px) 22vw, 100vw" quality={70} className="object-cover" />
                </div>
                <div className="md:col-span-4">
                  <span className="accent-serif text-xl text-champagne-ink">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="headline mt-1 text-3xl md:text-[2.5rem]">{a.title}</h3>
                </div>
                <div className="md:col-span-5">
                  <p className="font-medium leading-relaxed text-ink">{a.need}</p>
                  <p className="mt-2 leading-relaxed text-slate">{a.how}</p>
                  <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-navy">
                    {a.services.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
