export type Slot = { start: string; end?: string }; // ISO 8601 instants (UTC)
export type DayAvailability = { date: string; slots: Slot[] }; // date = YYYY-MM-DD in America/Toronto

export type BookingMode = "demo" | "live";

export type BookingInput = {
  serviceId: string;
  start: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  consent: boolean;
  idempotencyKey: string;
};

export type BookingResult = {
  reference: string;
  start: string;
  serviceId: string;
  mode: BookingMode;
};

export interface BookingProvider {
  mode: BookingMode;
  getAvailability(fromDate: string, days: number, serviceId: string): Promise<DayAvailability[]>;
  book(input: BookingInput): Promise<BookingResult>;
}

export class BookingError extends Error {
  constructor(
    public code: "SLOT_TAKEN" | "SLOT_INVALID" | "PROVIDER_ERROR" | "NOT_CONFIGURED" | "VALIDATION" | "RATE_LIMITED",
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}
