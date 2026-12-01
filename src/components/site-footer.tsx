import Link from "next/link";
import { Logo } from "@/components/ui";
import { categories, nav, site } from "@/content/site";

export function SiteFooter() {
  const o = site.ottawa;
  return (
    <footer className="on-dark bg-ink text-white">
      <div className="container-x py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="white" />
            <p className="mt-6 max-w-xs leading-relaxed text-mist">
              Tax, accounting and insurance for individuals, families and businesses. Serving
              Canadians since {site.founded.year}.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="eyebrow text-mist">Explore</h2>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.href}><a href={n.href} className="link-underline">{n.label}</a></li>
              ))}
              <li><Link href="/book" className="link-underline">Book Appointment</Link></li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-mist">Services</h2>
            <ul className="mt-5 space-y-3">
              {categories.map((c) => (
                <li key={c.id}><a href={`/#${c.anchor}`} className="link-underline">{c.title}</a></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-mist">Ottawa office</h2>
            <address className="mt-5 space-y-3 not-italic leading-relaxed">
              <p>
                {o.street}
                <br />
                {o.locality}, {o.region} {o.postalCode}
              </p>
              <p>
                <a href={o.phonePrimary.href} data-track="phone_click" data-track-location="footer" className="link-underline">
                  {o.phonePrimary.display}
                </a>
              </p>
              <p>
                <a href={`mailto:${o.email}`} data-track="email_click" data-track-location="footer" className="link-underline break-all">
                  {o.email}
                </a>
              </p>
            </address>
            {site.social.length > 0 && (
              <ul className="mt-6 flex gap-5">
                {site.social.map((s) => (
                  <li key={s.href}><a href={s.href} rel="noopener noreferrer" target="_blank" className="link-underline">{s.label}</a></li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line-dark pt-8 text-sm text-mist md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul className="flex gap-6">
            <li><Link href="/privacy" className="link-underline">Privacy Policy</Link></li>
            <li><Link href="/terms" className="link-underline">Terms of Use</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
