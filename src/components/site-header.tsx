"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import { Logo } from "@/components/ui";
import { nav, site } from "@/content/site";

export function SiteHeader({ variant = "home" }: { variant?: "home" | "minimal" }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = panelRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>("a,button");
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const solid = scrolled || variant === "minimal";

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        solid ? "bg-ivory/90 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md" : "bg-ivory"
      }`}
    >
      <div className="container-x flex h-[4.25rem] items-center justify-between gap-6 md:h-20">
        <Link href="/" aria-label="Feroza Financial home" className="shrink-0">
          <Logo />
        </Link>

        {variant === "home" && (
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9 text-[0.95rem] font-medium text-ink/80">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="link-underline py-1 hover:text-ink">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="flex items-center gap-2 md:gap-4">
          <a
            href={site.ottawa.phonePrimary.href}
            data-track="phone_click"
            data-track-location="header"
            className="hidden items-center gap-2 text-[0.95rem] font-medium text-ink/80 hover:text-ink md:flex"
          >
            <Phone aria-hidden className="size-4" strokeWidth={1.75} />
            {site.ottawa.phonePrimary.display}
          </a>
          <Link
            href="/book"
            data-track="appointment_cta_click"
            data-track-location="header"
            className="btn btn-primary hidden min-h-11 px-5 py-2.5 text-sm sm:inline-flex"
          >
            Book Appointment
          </Link>
          {variant === "home" && (
            <button
              ref={toggleRef}
              type="button"
              className="-mr-2 inline-flex size-11 items-center justify-center rounded-full text-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
            </button>
          )}
        </div>
      </div>

      {variant === "home" && open && (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-x-0 bottom-0 top-[4.25rem] z-40 flex flex-col overflow-y-auto bg-ivory md:top-20 lg:hidden"
        >
          <nav aria-label="Mobile" className="container-x flex-1 pt-6">
            <ul className="divide-y divide-line border-y border-line">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="headline flex items-center justify-between py-5 text-3xl"
                  >
                    {item.label}
                    <ArrowRight aria-hidden className="size-5 text-slate" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="container-x grid gap-3 pb-8 pt-6">
            <Link
              href="/book"
              onClick={() => setOpen(false)}
              data-track="appointment_cta_click"
              data-track-location="mobile_menu"
              className="btn btn-primary w-full"
            >
              Book an Appointment
            </Link>
            <a
              href={site.ottawa.phonePrimary.href}
              data-track="phone_click"
              data-track-location="mobile_menu"
              className="btn btn-ghost w-full"
            >
              <Phone aria-hidden className="size-4" /> Call {site.ottawa.phonePrimary.display}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
