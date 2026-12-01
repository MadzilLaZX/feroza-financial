/**
 * Shared validation for the booking form (used by the browser for instant
 * feedback and re-run on the server, which is the source of truth).
 */
import { findService } from "@/content/site";

export type ContactFields = { name: string; email: string; phone: string; message: string; consent: boolean };
export type FieldErrors = Partial<Record<keyof ContactFields | "serviceId" | "start", string>>;

export const LIMITS = { name: 100, email: 254, phone: 25, message: 500 };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Nine digits in a 3-3-3 pattern looks like a Social Insurance Number.
const SIN_LIKE = /(?<!\d)\d{3}[\s-]?\d{3}[\s-]?\d{3}(?!\d)/;

export function normalizePhone(raw: string) {
  const digits = raw.replace(/\D/g, "");
  return digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
}

export function validateContact(f: ContactFields): FieldErrors {
  const e: FieldErrors = {};
  const name = f.name.trim();
  if (name.length < 2) e.name = "Please enter your full name.";
  else if (name.length > LIMITS.name) e.name = "Please shorten your name to 100 characters or fewer.";

  const email = f.email.trim();
  if (!email) e.email = "Please enter your email address.";
  else if (email.length > LIMITS.email || !EMAIL.test(email)) e.email = "Please enter a valid email address, like name@example.com.";

  const phone = normalizePhone(f.phone);
  if (!f.phone.trim()) e.phone = "Please enter a phone number.";
  else if (phone.length < 10 || phone.length > 15 || f.phone.length > LIMITS.phone)
    e.phone = "Please enter a valid phone number, including area code.";

  if (f.message.length > LIMITS.message) e.message = `Please keep your message under ${LIMITS.message} characters.`;
  else if (SIN_LIKE.test(f.message))
    e.message = "For your security, please remove what looks like a Social Insurance Number. We will never ask for it here.";

  if (!f.consent) e.consent = "Please confirm you agree so we can contact you about this appointment.";
  return e;
}

export function validateBooking(body: unknown):
  | { ok: true; value: { serviceId: string; start: string; idempotencyKey: string } & ContactFields }
  | { ok: false; errors: FieldErrors } {
  const b = (body ?? {}) as Record<string, unknown>;
  const str = (k: string) => (typeof b[k] === "string" ? (b[k] as string) : "");
  const fields: ContactFields = {
    name: str("name"),
    email: str("email"),
    phone: str("phone"),
    message: str("message"),
    consent: b.consent === true,
  };
  const errors = validateContact(fields);
  const serviceId = str("serviceId");
  if (!findService(serviceId)) errors.serviceId = "Please choose a service.";
  const start = str("start");
  const t = Date.parse(start);
  if (!start || Number.isNaN(t)) errors.start = "Please choose an appointment time.";
  else if (t < Date.now()) errors.start = "That time has passed. Please choose another.";
  const idempotencyKey = str("idempotencyKey");
  if (!/^[A-Za-z0-9-]{16,64}$/.test(idempotencyKey)) errors.start = errors.start ?? "Please refresh the page and try again.";
  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    value: {
      ...fields,
      name: fields.name.trim(),
      email: fields.email.trim().toLowerCase(),
      phone: fields.phone.trim(),
      message: fields.message.trim(),
      serviceId,
      start: new Date(t).toISOString(),
      idempotencyKey,
    },
  };
}
