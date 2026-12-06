"use client";

import { CalendarCheckIcon, InfoIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { type Locale, type SalonText, type ServiceId, salon, serviceDetails, serviceIds, timeSlots } from "@/content/salon";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<"service" | "day" | "time", string>>;

/** "YYYY-MM-DD" for a date in the visitor's own time zone. */
function isoDay(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function formatTime(slot: string, locale: Locale) {
  const [h, m] = slot.split(":").map(Number);
  return new Intl.DateTimeFormat(locale === "es" ? "es-US" : "en-US", { hour: "numeric", minute: "2-digit" }).format(new Date(2000, 0, 1, h, m));
}

/**
 * A demo of online booking: choose a service, a day and a time, and see the confirmation
 * step. It runs only in the browser, asks for no personal details, and sends nothing.
 */
export function BookingForm({ locale, t }: { locale: Locale; t: SalonText }) {
  const [service, setService] = useState<ServiceId | "">("");
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const result = useRef<HTMLDivElement>(null);
  const dayInput = useRef<HTMLInputElement>(null);
  const b = t.booking;

  // Bookings start tomorrow, in the visitor's own time zone (so it's set in the browser).
  const tomorrow = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return isoDay(d);
  };
  useEffect(() => {
    if (dayInput.current) dayInput.current.min = tomorrow();
  }, []);

  useEffect(() => {
    if (done) result.current?.focus();
  }, [done]);

  const isMonday = (value: string) => value !== "" && new Date(`${value}T12:00:00`).getDay() === 1;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const next: Errors = {};
    if (!service) next.service = b.errors.service;
    if (!day || day < tomorrow()) next.day = b.errors.day;
    else if (isMonday(day)) next.day = b.closed;
    if (!time) next.time = b.errors.time;
    setErrors(next);
    if (Object.keys(next).length === 0) setDone(true);
  }

  if (done && service) {
    const date = new Intl.DateTimeFormat(locale === "es" ? "es-US" : "en-US", { weekday: "long", month: "long", day: "numeric" }).format(
      new Date(`${day}T12:00:00`),
    );
    return (
      <div ref={result} tabIndex={-1} role="status" className="rounded-3xl bg-white p-8 text-center shadow-sm outline-none">
        <CalendarCheckIcon className="mx-auto size-12 text-plum" aria-hidden />
        <h3 className="mt-4 text-3xl">{b.doneTitle}</h3>
        <p className="mt-4 text-sm font-semibold tracking-widest text-plum uppercase">{b.summary}</p>
        <p className="mt-1 text-lg">
          {t.services.names[service]} · {date} · {formatTime(time, locale)}
        </p>
        <p className="mx-auto mt-4 max-w-md text-muted">{b.doneText}</p>
        <button
          type="button"
          onClick={() => {
            setDone(false);
            setService("");
            setDay("");
            setTime("");
          }}
          className="mt-6 font-semibold text-plum underline underline-offset-4"
        >
          {b.again}
        </button>
      </div>
    );
  }

  const fieldClass = (bad?: string) =>
    cn(
      "mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-base focus:border-plum focus:ring-2 focus:ring-plum/20 focus:outline-none",
      bad ? "border-red-700" : "border-ink/20",
    );

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
      <p className="flex gap-2.5 rounded-xl bg-blush/70 px-4 py-3 text-sm text-plum-dark">
        <InfoIcon className="mt-0.5 size-4 shrink-0" aria-hidden />
        {b.demo}
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className="text-sm font-semibold">
            {b.service}
          </label>
          <select
            id="service"
            value={service}
            onChange={(e) => setService(e.target.value as ServiceId)}
            aria-invalid={errors.service ? true : undefined}
            aria-describedby={errors.service ? "service-error" : undefined}
            className={fieldClass(errors.service)}
          >
            <option value="">{b.choose}</option>
            {serviceIds.map((id) => (
              <option key={id} value={id}>
                {t.services.names[id]} ({serviceDetails[id].minutes} {t.services.minutes})
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="service-error" className="mt-1.5 text-sm font-medium text-red-700">
              {errors.service}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="day" className="text-sm font-semibold">
            {b.day}
          </label>
          <input
            id="day"
            ref={dayInput}
            type="date"
            value={day}
            onChange={(e) => setDay(e.target.value)}
            aria-invalid={errors.day ? true : undefined}
            aria-describedby={errors.day ? "day-error" : undefined}
            className={fieldClass(errors.day)}
          />
          {errors.day && (
            <p id="day-error" className="mt-1.5 text-sm font-medium text-red-700">
              {errors.day}
            </p>
          )}
        </div>
      </div>

      <fieldset className="mt-6" aria-describedby={errors.time ? "time-error" : undefined}>
        <legend className="text-sm font-semibold">{b.time}</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {timeSlots.map((slot) => (
            <label
              key={slot}
              className={cn(
                "cursor-pointer rounded-full border px-4 py-2 text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-plum",
                time === slot ? "border-plum bg-plum text-white" : "border-ink/20 bg-white hover:border-plum",
              )}
            >
              <input type="radio" name="time" value={slot} checked={time === slot} onChange={() => setTime(slot)} className="sr-only" />
              {formatTime(slot, locale)}
            </label>
          ))}
        </div>
        {errors.time && (
          <p id="time-error" className="mt-1.5 text-sm font-medium text-red-700">
            {errors.time}
          </p>
        )}
      </fieldset>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" className="rounded-full bg-plum px-7 py-3 font-semibold text-white transition-colors hover:bg-plum-dark">
          {b.submit}
        </button>
        <p className="text-sm text-muted">
          {b.orCall}{" "}
          <a href={salon.phoneHref} className="font-semibold text-plum underline underline-offset-4">
            {salon.phone}
          </a>
        </p>
      </div>
    </form>
  );
}
