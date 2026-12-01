"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Loader2, MapPin, Phone, RefreshCw, ShieldCheck, CalendarPlus } from "lucide-react";
import { track } from "@/lib/analytics";
import { LIMITS, validateContact, type ContactFields, type FieldErrors } from "@/lib/booking/validation";
import type { DayAvailability, BookingResult } from "@/lib/booking/types";

type Cat = { id: string; title: string };
type Svc = { id: string; name: string; category: string; summary: string };
type Office = { street: string; city: string; phone: { display: string; href: string }; email: string; mapsUrl: string };
type Mode = "demo" | "live" | "disabled";

const TZ = "America/Toronto";
const STEPS = ["Service", "Date & time", "Your details", "Review"] as const;

const fmtTime = (iso: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: TZ, hour: "numeric", minute: "2-digit" }).format(new Date(iso));
const fmtLongDate = (iso: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: TZ, weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(new Date(iso));
const keyToDate = (key: string) => new Date(`${key}T12:00:00Z`);
const fmtKey = (key: string, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "UTC", ...opts }).format(keyToDate(key));
const hourInTz = (iso: string) =>
  Number(new Intl.DateTimeFormat("en-US", { timeZone: TZ, hour: "numeric", hourCycle: "h23" }).format(new Date(iso)));
const newKey = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}-k`;

export function BookingFlow({
  mode,
  categories,
  services,
  general,
  office,
}: {
  mode: Mode;
  categories: Cat[];
  services: Svc[];
  general: { id: string; name: string; summary: string };
  office: Office;
}) {
  const params = useSearchParams();
  const allServices = useMemo(() => [...services, { ...general, category: "general" }], [services, general]);
  const initialService = allServices.some((s) => s.id === params.get("service")) ? params.get("service")! : "";

  const [step, setStep] = useState(0);
  const [done, setDone] = useState<BookingResult | null>(null);
  const [serviceId, setServiceId] = useState(initialService);
  const [days, setDays] = useState<DayAvailability[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [date, setDate] = useState<string>("");
  const [start, setStart] = useState<string>("");
  const [notice, setNotice] = useState<string | null>(null);
  const [fields, setFields] = useState<ContactFields>({ name: "", email: "", phone: "", message: "", consent: false });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");
  const idemKey = useRef<string>("");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const stepRef = useRef(0);
  const doneRef = useRef(false);
  const firstRender = useRef(true);
  const uid = useId();

  const service = allServices.find((s) => s.id === serviceId);

  // Move focus to the step heading on step change (screen reader + keyboard context).
  useEffect(() => {
    stepRef.current = step;
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
    track("booking_step_viewed", { step: step + 1, mode: mode === "live" ? "live" : "demo" });
  }, [step, done, mode]);

  // Abandonment: fires once if the visitor leaves after starting but before completing.
  useEffect(() => {
    function onHide() {
      if (started.current && !doneRef.current) {
        track("booking_abandoned", { step: stepRef.current + 1 });
        started.current = false;
      }
    }
    window.addEventListener("pagehide", onHide);
    return () => window.removeEventListener("pagehide", onHide);
  }, []);

  const loadAvailability = useCallback(
    async (from?: string, append = false) => {
      if (!serviceId) return;
      setLoading(true);
      setLoadError(null);
      try {
        const q = new URLSearchParams({ service: serviceId, days: "14" });
        if (from) q.set("from", from);
        const res = await fetch(`/api/booking/availability?${q}`, { cache: "no-store" });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error ?? "Availability could not be loaded.");
        setDays((prev) => (append ? [...prev, ...data.days] : data.days));
        if (!append) {
          const first = (data.days as DayAvailability[]).find((d) => d.slots.length);
          setDate((cur) => (cur && data.days.some((d: DayAvailability) => d.date === cur && d.slots.length) ? cur : first?.date ?? ""));
        }
      } catch (e) {
        setLoadError(e instanceof Error ? e.message : "Availability could not be loaded.");
      } finally {
        setLoading(false);
      }
    },
    [serviceId],
  );

  function chooseService(id: string) {
    setServiceId(id);
    setDays([]);
    setDate("");
    setStart("");
    const s = allServices.find((x) => x.id === id);
    track("service_selected", { service_id: id, service_category: s?.category });
    if (!started.current) {
      started.current = true;
      track("booking_started", { service_id: id });
    }
  }

  function goTo(next: number) {
    setNotice(null);
    setSubmitError(null);
    if (next === 1 && days.length === 0) void loadAvailability();
    if (next === 3) idemKey.current = idemKey.current || newKey();
    setStep(next);
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  function continueFromDetails() {
    const all = validateContact({ ...fields, consent: true });
    setErrors(all);
    const firstBad = (["name", "email", "phone", "message"] as const).find((k) => all[k]);
    if (firstBad) {
      document.getElementById(`${uid}-${firstBad}`)?.focus();
      return;
    }
    goTo(3);
  }

  async function confirm() {
    if (submitting) return;
    if (!fields.consent) {
      setErrors((e) => ({ ...e, consent: "Please confirm you agree so we can contact you about this appointment." }));
      document.getElementById(`${uid}-consent`)?.focus();
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serviceId, start, ...fields, idempotencyKey: idemKey.current, company: honeypot }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 409) {
        setStart("");
        idemKey.current = "";
        setNotice(data.error ?? "That time was just taken. Please choose another.");
        setStep(1);
        void loadAvailability(undefined, false);
        return;
      }
      if (res.status === 422 && data.fields) {
        setErrors(data.fields);
        if (data.fields.start || data.fields.serviceId) {
          setNotice(data.fields.start ?? data.fields.serviceId);
          setStep(data.fields.serviceId ? 0 : 1);
        } else setStep(2);
        return;
      }
      if (!res.ok) throw new Error(data.error ?? "Something went wrong. Please try again.");
      doneRef.current = true;
      track("booking_completed", { service_id: serviceId, mode: data.mode === "live" ? "live" : "demo" });
      setDone(data as BookingResult);
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const selectedDay = days.find((d) => d.date === date);
  const lastLoaded = days.at(-1)?.date;

  if (mode === "disabled") {
    return (
      <div className="mt-12 max-w-2xl rounded-[var(--radius-lg)] border border-line bg-paper p-8 md:p-10">
        <h2 className="headline text-2xl">Online booking is coming soon.</h2>
        <p className="mt-3 leading-relaxed text-slate">
          In the meantime, call or email the Ottawa office and we will find a time that suits you.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a href={office.phone.href} className="btn btn-primary" data-track="phone_click" data-track-location="booking_disabled">
            <Phone aria-hidden className="size-4" /> {office.phone.display}
          </a>
          <a href={`mailto:${office.email}`} className="btn btn-ghost" data-track="email_click" data-track-location="booking_disabled">
            Email us
          </a>
        </div>
      </div>
    );
  }

  if (done) return <Confirmation result={done} serviceName={service?.name ?? ""} office={office} email={fields.email} headingRef={headingRef} />;

  return (
    <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-14">
      <div className="min-w-0">
        {/* Progress */}
        <nav aria-label="Booking progress">
          <ol className="grid grid-cols-4 gap-2">
            {STEPS.map((label, i) => (
              <li key={label} aria-current={i === step ? "step" : undefined}>
                <span className={`block h-1 rounded-full transition-colors duration-500 ${i <= step ? "bg-navy" : "bg-line"}`} />
                <span className={`mt-3 hidden text-sm sm:block ${i === step ? "font-semibold text-ink" : "text-slate"}`}>
                  <span className="sr-only">Step {i + 1}: </span>
                  {label}
                  {i < step && <span className="sr-only"> (completed)</span>}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-sm text-slate sm:hidden">
            Step {step + 1} of {STEPS.length}: <span className="font-semibold text-ink">{STEPS[step]}</span>
          </p>
        </nav>

        {notice && (
          <p role="alert" className="mt-8 rounded-[var(--radius-md)] border border-champagne-ink/40 bg-[#fbf4e4] px-5 py-4 text-[0.95rem]">
            {notice}
          </p>
        )}

        <div className="mt-10">
          {step === 0 && (
            <section aria-labelledby={`${uid}-h`}>
              <StepHeading id={`${uid}-h`} ref={headingRef}>What can we help with?</StepHeading>
              <div className="mt-8 space-y-10">
                {categories.map((c) => (
                  <fieldset key={c.id}>
                    <legend className="eyebrow text-champagne-ink">{c.title}</legend>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {services.filter((s) => s.category === c.id).map((s) => (
                        <ChoiceCard key={s.id} name="service" value={s.id} checked={serviceId === s.id} onChange={() => chooseService(s.id)} title={s.name} desc={s.summary} />
                      ))}
                    </div>
                  </fieldset>
                ))}
                <fieldset>
                  <legend className="eyebrow text-champagne-ink">Something else</legend>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <ChoiceCard name="service" value={general.id} checked={serviceId === general.id} onChange={() => chooseService(general.id)} title={general.name} desc={general.summary} />
                  </div>
                </fieldset>
              </div>
              <StepNav>
                <span />
                <button type="button" className="btn btn-primary" disabled={!serviceId} onClick={() => goTo(1)} aria-disabled={!serviceId}>
                  Continue <ArrowRight aria-hidden className="arrow size-4" />
                </button>
              </StepNav>
            </section>
          )}

          {step === 1 && (
            <section aria-labelledby={`${uid}-h`}>
              <StepHeading id={`${uid}-h`} ref={headingRef}>Choose a date and time.</StepHeading>
              <p className="mt-3 text-slate">All times are Ottawa time (Eastern).</p>

              {loadError ? (
                <div role="alert" className="mt-8 rounded-[var(--radius-md)] border border-line bg-paper p-6">
                  <p className="font-medium">{loadError}</p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button type="button" className="btn btn-primary" onClick={() => loadAvailability()}>
                      <RefreshCw aria-hidden className="size-4" /> Try again
                    </button>
                    <a href={office.phone.href} className="btn btn-ghost" data-track="phone_click" data-track-location="booking_error">
                      Call {office.phone.display}
                    </a>
                  </div>
                </div>
              ) : loading && days.length === 0 ? (
                <div aria-busy="true" aria-live="polite" className="mt-8">
                  <span className="sr-only">Loading available times…</span>
                  <div className="flex gap-2 overflow-hidden">
                    {Array.from({ length: 7 }).map((_, i) => <div key={i} className="skeleton h-24 w-20 shrink-0 rounded-[var(--radius-md)]" />)}
                  </div>
                  <div className="mt-8 grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, i) => <div key={i} className="skeleton h-12 rounded-[var(--radius-md)]" />)}
                  </div>
                </div>
              ) : (
                <>
                  <fieldset className="mt-8">
                    <legend className="eyebrow text-slate">Date</legend>
                    <div className="-mx-5 mt-4 flex snap-x gap-2 overflow-x-auto px-5 pb-3 md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
                      {days.map((d) => {
                        const disabled = d.slots.length === 0;
                        const checked = d.date === date;
                        return (
                          <label
                            key={d.date}
                            className={`relative flex w-[4.75rem] shrink-0 snap-start flex-col items-center rounded-[var(--radius-md)] border px-2 py-3 text-center transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-navy ${
                              checked ? "border-navy bg-navy text-white" : disabled ? "cursor-not-allowed border-line/70 text-slate/60" : "cursor-pointer border-line bg-paper hover:border-ink/40"
                            }`}
                          >
                            <input type="radio" name="date" value={d.date} checked={checked} disabled={disabled} onChange={() => { setDate(d.date); setStart(""); }} className="sr-only" />
                            <span className="text-xs font-medium uppercase tracking-wider">{fmtKey(d.date, { weekday: "short" })}</span>
                            <span className="headline mt-1 text-2xl">{fmtKey(d.date, { day: "numeric" })}</span>
                            <span className="text-xs">{fmtKey(d.date, { month: "short" })}</span>
                            <span className="sr-only">{disabled ? ", no times available" : `, ${d.slots.length} times available`}</span>
                          </label>
                        );
                      })}
                      {lastLoaded && (
                        <button
                          type="button"
                          onClick={() => {
                            const next = new Date(keyToDate(lastLoaded).getTime() + 86400000).toISOString().slice(0, 10);
                            void loadAvailability(next, true);
                          }}
                          disabled={loading}
                          className="flex w-[4.75rem] shrink-0 flex-col items-center justify-center rounded-[var(--radius-md)] border border-dashed border-line px-2 py-3 text-xs font-medium text-navy hover:border-navy"
                        >
                          {loading ? <Loader2 aria-hidden className="size-5 animate-spin" /> : <ArrowRight aria-hidden className="size-5" />}
                          <span className="mt-1">Later dates</span>
                        </button>
                      )}
                    </div>
                  </fieldset>

                  <fieldset className="mt-8" aria-live="polite">
                    <legend className="eyebrow text-slate">
                      {selectedDay ? `Times on ${fmtKey(selectedDay.date, { weekday: "long", month: "long", day: "numeric" })}` : "Time"}
                    </legend>
                    {!selectedDay ? (
                      <p className="mt-4 text-slate">
                        {days.some((d) => d.slots.length) ? "Select a date to see available times." : "No times are available in this period. Try later dates or call us."}
                      </p>
                    ) : (
                      <div className="mt-4 space-y-6">
                        {(["Morning", "Afternoon", "Evening"] as const).map((part) => {
                          const slots = selectedDay.slots.filter((s) => {
                            const h = hourInTz(s.start);
                            return part === "Morning" ? h < 12 : part === "Afternoon" ? h >= 12 && h < 17 : h >= 17;
                          });
                          if (!slots.length) return null;
                          return (
                            <div key={part}>
                              <p className="text-sm text-slate">{part}</p>
                              <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5">
                                {slots.map((s) => {
                                  const checked = s.start === start;
                                  return (
                                    <label
                                      key={s.start}
                                      className={`flex min-h-12 cursor-pointer items-center justify-center rounded-[var(--radius-md)] border text-[0.95rem] font-medium transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-navy ${
                                        checked ? "border-navy bg-navy text-white" : "border-line bg-paper hover:border-ink/40"
                                      }`}
                                    >
                                      <input type="radio" name="time" value={s.start} checked={checked} onChange={() => { setStart(s.start); idemKey.current = ""; }} className="sr-only" />
                                      {fmtTime(s.start)}
                                    </label>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </fieldset>
                </>
              )}
              <StepNav>
                <BackButton onClick={() => goTo(0)} />
                <button type="button" className="btn btn-primary" disabled={!start} aria-disabled={!start} onClick={() => goTo(2)}>
                  Continue <ArrowRight aria-hidden className="arrow size-4" />
                </button>
              </StepNav>
            </section>
          )}

          {step === 2 && (
            <section aria-labelledby={`${uid}-h`}>
              <StepHeading id={`${uid}-h`} ref={headingRef}>How can we reach you?</StepHeading>
              <p className="mt-3 text-slate">We only use these details to confirm and manage your appointment.</p>
              <form
                noValidate
                className="mt-8 grid gap-6 md:grid-cols-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  continueFromDetails();
                }}
              >
                <Field id={`${uid}-name`} label="Full name" error={errors.name} className="md:col-span-2">
                  <input id={`${uid}-name`} name="name" autoComplete="name" maxLength={LIMITS.name} value={fields.name}
                    onChange={(e) => setFields({ ...fields, name: e.target.value })} aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? `${uid}-name-err` : undefined} required className={inputCls(!!errors.name)} />
                </Field>
                <Field id={`${uid}-email`} label="Email" error={errors.email}>
                  <input id={`${uid}-email`} name="email" type="email" inputMode="email" autoComplete="email" maxLength={LIMITS.email} value={fields.email}
                    onChange={(e) => setFields({ ...fields, email: e.target.value })} aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? `${uid}-email-err` : undefined} required className={inputCls(!!errors.email)} />
                </Field>
                <Field id={`${uid}-phone`} label="Phone number" error={errors.phone}>
                  <input id={`${uid}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={LIMITS.phone} value={fields.phone}
                    onChange={(e) => setFields({ ...fields, phone: e.target.value })} aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? `${uid}-phone-err` : undefined} required placeholder="613-555-0123" className={inputCls(!!errors.phone)} />
                </Field>
                <Field id={`${uid}-message`} label="Anything we should know?" optional error={errors.message} className="md:col-span-2"
                  hint={`A sentence or two is plenty. Please do not include your SIN, banking or health details. ${fields.message.length}/${LIMITS.message}`}>
                  <textarea id={`${uid}-message`} name="message" rows={4} maxLength={LIMITS.message} value={fields.message}
                    onChange={(e) => setFields({ ...fields, message: e.target.value })} aria-invalid={!!errors.message}
                    aria-describedby={`${uid}-message-hint${errors.message ? ` ${uid}-message-err` : ""}`} className={`${inputCls(!!errors.message)} resize-y`} />
                </Field>
                {/* Honeypot for bots: hidden from people and assistive technology. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label>
                    Company
                    <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                  </label>
                </div>
                <div className="md:col-span-2">
                  <StepNav>
                    <BackButton onClick={() => goTo(1)} />
                    <button type="submit" className="btn btn-primary">
                      Review booking <ArrowRight aria-hidden className="arrow size-4" />
                    </button>
                  </StepNav>
                </div>
              </form>
            </section>
          )}

          {step === 3 && service && (
            <section aria-labelledby={`${uid}-h`}>
              <StepHeading id={`${uid}-h`} ref={headingRef}>Review and confirm.</StepHeading>
              <dl className="mt-8 divide-y divide-line border-y border-line">
                <ReviewRow label="Service" value={service.name} onEdit={() => goTo(0)} />
                <ReviewRow label="Date & time" value={`${fmtLongDate(start)} at ${fmtTime(start)} (Ottawa time)`} onEdit={() => goTo(1)} />
                <ReviewRow label="Location" value={`${office.street}, ${office.city}`} />
                <ReviewRow
                  label="Your details"
                  value={
                    <>
                      {fields.name}
                      <br />
                      {fields.email}
                      <br />
                      {fields.phone}
                      {fields.message && (
                        <>
                          <br />
                          <span className="text-slate">&ldquo;{fields.message}&rdquo;</span>
                        </>
                      )}
                    </>
                  }
                  onEdit={() => goTo(2)}
                />
              </dl>

              <div className="mt-8 rounded-[var(--radius-md)] bg-sand p-5 md:p-6">
                <label htmlFor={`${uid}-consent`} className="flex cursor-pointer gap-4">
                  <input
                    id={`${uid}-consent`}
                    type="checkbox"
                    checked={fields.consent}
                    onChange={(e) => {
                      setFields({ ...fields, consent: e.target.checked });
                      if (e.target.checked) setErrors((er) => ({ ...er, consent: undefined }));
                    }}
                    aria-invalid={!!errors.consent}
                    aria-describedby={errors.consent ? `${uid}-consent-err` : undefined}
                    className="mt-1 size-5 shrink-0 accent-navy"
                  />
                  <span className="text-[0.95rem] leading-relaxed">
                    I agree that Feroza Financial may use these details to confirm and manage this appointment, as described in the{" "}
                    <Link href="/privacy" target="_blank" className="font-medium text-navy underline underline-offset-4">
                      Privacy Policy<span className="sr-only"> (opens in a new tab)</span>
                    </Link>
                    .
                  </span>
                </label>
                {errors.consent && (
                  <p id={`${uid}-consent-err`} className="mt-3 pl-9 text-sm font-medium text-[#a12a1f]">{errors.consent}</p>
                )}
              </div>

              {submitError && (
                <div role="alert" className="mt-6 rounded-[var(--radius-md)] border border-[#a12a1f]/30 bg-[#fdf1ef] p-5">
                  <p className="font-medium text-[#7d1f16]">{submitError}</p>
                  <p className="mt-1 text-sm text-slate">
                    You can try again, or call {office.phone.display} and we will book it for you.
                  </p>
                </div>
              )}

              <StepNav>
                <BackButton onClick={() => goTo(2)} disabled={submitting} />
                <button type="button" className="btn btn-primary min-w-48" onClick={confirm} disabled={submitting} aria-busy={submitting}>
                  {submitting ? (
                    <>
                      <Loader2 aria-hidden className="size-4 animate-spin" /> Confirming…
                    </>
                  ) : (
                    <>
                      {mode === "demo" ? "Confirm demo booking" : "Confirm booking"} <Check aria-hidden className="size-4" />
                    </>
                  )}
                </button>
              </StepNav>
              {mode === "demo" && (
                <p className="mt-4 text-sm text-slate">Demonstration only: no appointment will be created and nothing will be sent.</p>
              )}
            </section>
          )}
        </div>
      </div>

      <Summary service={service?.name} start={start} office={office} />
    </div>
  );
}

/* ---------- pieces ---------- */

const inputCls = (bad: boolean) =>
  `block w-full rounded-[var(--radius-md)] border bg-paper px-4 py-3.5 text-base text-ink placeholder:text-slate/60 transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-navy ${
    bad ? "border-[#a12a1f]" : "border-line hover:border-ink/30"
  }`;

function StepHeading({ id, children, ref }: { id: string; children: React.ReactNode; ref: React.Ref<HTMLHeadingElement> }) {
  return (
    <h2 id={id} ref={ref} tabIndex={-1} className="headline text-3xl outline-none md:text-4xl">
      {children}
    </h2>
  );
}

function StepNav({ children }: { children: React.ReactNode }) {
  // Sticky on small screens so "Continue" is always within reach; static on desktop.
  return (
    <div className="sticky bottom-0 z-10 -mx-5 mt-12 flex items-center justify-between gap-4 border-t border-line bg-ivory/95 px-5 py-4 backdrop-blur md:static md:mx-0 md:bg-transparent md:px-0 md:pb-0 md:pt-6 md:backdrop-blur-none">
      {children}
    </div>
  );
}

function BackButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} className="inline-flex min-h-11 items-center gap-2 rounded-full px-2 font-medium text-ink/80 hover:text-ink disabled:opacity-50">
      <ArrowLeft aria-hidden className="size-4" /> Back
    </button>
  );
}

function ChoiceCard({ name, value, checked, onChange, title, desc }: { name: string; value: string; checked: boolean; onChange: () => void; title: string; desc: string }) {
  return (
    <label
      className={`group relative flex cursor-pointer gap-4 rounded-[var(--radius-md)] border p-5 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-navy ${
        checked ? "border-navy bg-paper shadow-[inset_0_0_0_1px_var(--color-navy)]" : "border-line bg-paper hover:border-ink/30"
      }`}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      <span aria-hidden className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors ${checked ? "border-navy bg-navy" : "border-ink/30"}`}>
        {checked && <Check className="size-3 text-white" strokeWidth={3} />}
      </span>
      <span>
        <span className="block font-display font-semibold tracking-tight">{title}</span>
        <span className="mt-1 block text-sm leading-relaxed text-slate">{desc}</span>
      </span>
    </label>
  );
}

function Field({ id, label, error, hint, optional, className = "", children }: { id: string; label: string; error?: string; hint?: string; optional?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">
        {label} {optional && <span className="font-normal text-slate">(optional)</span>}
      </label>
      {children}
      {hint && <p id={`${id}-hint`} className="mt-2 text-sm text-slate">{hint}</p>}
      {error && <p id={`${id}-err`} className="mt-2 text-sm font-medium text-[#a12a1f]">{error}</p>}
    </div>
  );
}

function ReviewRow({ label, value, onEdit }: { label: string; value: React.ReactNode; onEdit?: () => void }) {
  return (
    <div className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-5 md:grid-cols-[10rem_1fr_auto]">
      <dt className="text-sm text-slate md:pt-0.5">{label}</dt>
      <dd className="col-span-2 row-start-2 font-medium leading-relaxed md:col-span-1 md:row-start-1 md:col-start-2">{value}</dd>
      {onEdit && (
        <button type="button" onClick={onEdit} className="col-start-2 row-start-1 self-start text-sm font-medium text-navy underline underline-offset-4 md:col-start-3">
          Edit<span className="sr-only"> {label}</span>
        </button>
      )}
    </div>
  );
}

function Summary({ service, start, office }: { service?: string; start: string; office: Office }) {
  return (
    <aside aria-label="Appointment summary" className="lg:sticky lg:top-28 lg:self-start">
      <div className="rounded-[var(--radius-lg)] bg-ink p-7 text-white on-dark">
        <p className="eyebrow text-champagne">Your appointment</p>
        <dl className="mt-6 space-y-5">
          <div>
            <dt className="text-sm text-mist">Service</dt>
            <dd className="mt-1 font-display font-semibold">{service ?? "Not selected yet"}</dd>
          </div>
          <div>
            <dt className="text-sm text-mist">When</dt>
            <dd className="mt-1 font-display font-semibold">{start ? `${fmtLongDate(start)}, ${fmtTime(start)}` : "Not selected yet"}</dd>
          </div>
          <div>
            <dt className="text-sm text-mist">Where</dt>
            <dd className="mt-1 flex gap-2 leading-snug">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-champagne" />
              <span>
                {office.street}
                <br />
                {office.city}
              </span>
            </dd>
          </div>
        </dl>
        <div className="mt-7 flex gap-3 border-t border-line-dark pt-6 text-sm text-mist">
          <ShieldCheck aria-hidden className="size-5 shrink-0 text-champagne" />
          <p>We never ask for your SIN or banking details to book. Bring documents to your appointment instead.</p>
        </div>
      </div>
    </aside>
  );
}

function Confirmation({ result, serviceName, office, email, headingRef }: { result: BookingResult; serviceName: string; office: Office; email: string; headingRef: React.Ref<HTMLHeadingElement> }) {
  const demo = result.mode === "demo";
  const ics = useMemo(() => {
    if (demo) return null;
    const s = new Date(result.start);
    const e = new Date(s.getTime() + 60 * 60000);
    const f = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const body = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Feroza Financial//Booking//EN", "BEGIN:VEVENT",
      `UID:${result.reference}@ferozafinancial.com`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(s)}`, `DTEND:${f(e)}`,
      `SUMMARY:Feroza Financial: ${serviceName}`, `LOCATION:${office.street}\\, ${office.city}`, "END:VEVENT", "END:VCALENDAR",
    ].join("\r\n");
    return `data:text/calendar;charset=utf-8,${encodeURIComponent(body)}`;
  }, [demo, result, serviceName, office]);

  return (
    <section aria-labelledby="confirm-title" className="mt-12 max-w-3xl">
      <span className="inline-flex size-14 items-center justify-center rounded-full bg-navy text-white">
        <Check aria-hidden className="size-7" strokeWidth={2.5} />
      </span>
      <h2 id="confirm-title" ref={headingRef} tabIndex={-1} className="headline mt-8 text-4xl outline-none md:text-5xl">
        {demo ? "Demo booking complete." : "You’re booked."}
      </h2>
      {demo ? (
        <p role="status" className="mt-5 rounded-[var(--radius-md)] border border-champagne-ink/40 bg-[#fbf4e4] px-5 py-4 leading-relaxed">
          <strong>This was a demonstration.</strong> No appointment was created and nothing was sent to Feroza Financial.
          In production, this step confirms a real booking in the office calendar.
        </p>
      ) : (
        <p role="status" className="mt-5 text-lg leading-relaxed text-slate">
          We have your appointment. A confirmation will be sent to <span className="font-medium text-ink">{email}</span>.
        </p>
      )}
      <dl className="mt-10 grid gap-6 border-y border-line py-8 sm:grid-cols-2">
        <div><dt className="text-sm text-slate">Service</dt><dd className="mt-1 font-display text-lg font-semibold">{serviceName}</dd></div>
        <div><dt className="text-sm text-slate">Reference</dt><dd className="mt-1 font-display text-lg font-semibold">{result.reference}</dd></div>
        <div><dt className="text-sm text-slate">When</dt><dd className="mt-1 font-display text-lg font-semibold">{fmtLongDate(result.start)}, {fmtTime(result.start)}</dd></div>
        <div><dt className="text-sm text-slate">Where</dt><dd className="mt-1 font-display text-lg font-semibold">{office.street}, {office.city}</dd></div>
      </dl>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        {ics && (
          <a href={ics} download="feroza-appointment.ics" className="btn btn-primary">
            <CalendarPlus aria-hidden className="size-4" /> Add to calendar
          </a>
        )}
        <a href={office.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" data-track="directions_click" data-track-location="booking_confirmation">
          Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
        </a>
        <Link href="/" className="btn btn-ghost">Back to home</Link>
      </div>
      <p className="mt-8 text-slate">Need to change something? Call {office.phone.display}.</p>
    </section>
  );
}
