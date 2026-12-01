import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <SiteHeader variant="minimal" />
      <main id="main" className="bg-ivory">
        <div role="note" className="border-b border-champagne/60 bg-[#fbf4e4]">
          <p className="container-x py-3 text-center text-sm">
            <strong className="font-semibold">Draft for client review.</strong> This document has not yet been approved by
            Feroza Financial or reviewed by legal counsel.
          </p>
        </div>
        <article className="container-x max-w-3xl pb-24 pt-12 md:pt-20">
          <h1 className="headline text-[clamp(2.5rem,6vw,4.25rem)]">{title}</h1>
          <p className="mt-4 text-sm text-slate">Last updated: {updated}</p>
          <div className="legal mt-12 space-y-5 leading-relaxed text-ink/85 [&_a]:text-navy [&_a]:underline [&_a]:underline-offset-4 [&_h2]:headline [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:space-y-2">
            {children}
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
