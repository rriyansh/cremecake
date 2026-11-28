"use client";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { SITE } from "@/lib/site";

interface Values { name: string; phone: string; email: string; date: string; time: string; guests: string; notes: string }
type Errors = Partial<Record<keyof Values, string>>;
const empty: Values = { name: "", phone: "", email: "", date: "", time: "", guests: "2", notes: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  if (!/^(\+91[\s-]?)?[6-9]\d{9}$/.test(v.phone.replace(/[\s-]/g, "").replace(/^\+91/, "+91"))) e.phone = "Enter a valid 10-digit Indian mobile number.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email address.";
  if (!v.date) e.date = "Choose a date.";
  else if (new Date(v.date) < new Date(new Date().toDateString())) e.date = "Choose today or a future date.";
  if (!v.time) e.time = "Choose a time between 7:00 AM and 9:00 PM.";
  else if (v.time < "07:00" || v.time > "21:00") e.time = "We are open 7:00 AM – 9:00 PM.";
  const g = Number(v.guests);
  if (!Number.isInteger(g) || g < 1 || g > 12) e.guests = "Guests must be between 1 and 12.";
  return e;
}

export default function ReservationForm() {
  const [v, setV] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const on = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV({ ...v, [e.target.name]: e.target.value });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    // Hands off to the visitor's mail app. Replace with an API route when a backend is available.
    const body = `Name: ${v.name}\nPhone: ${v.phone}\nEmail: ${v.email}\nDate: ${v.date}\nTime: ${v.time}\nGuests: ${v.guests}\nNotes: ${v.notes}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Table inquiry")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const field = "w-full rounded-lg border border-sage bg-ivory px-4 py-3 font-sub text-sm";
  const Err = ({ k }: { k: keyof Values }) => errors[k] ? <p role="alert" className="text-xs mt-1 font-sub">{errors[k]}</p> : null;

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2" aria-label="Table reservation inquiry">
      <label className="font-sub text-sm sm:col-span-2">Full name<input name="name" value={v.name} onChange={on} className={field} autoComplete="name" /><Err k="name" /></label>
      <label className="font-sub text-sm">Phone<input name="phone" value={v.phone} onChange={on} className={field} inputMode="tel" autoComplete="tel" /><Err k="phone" /></label>
      <label className="font-sub text-sm">Email<input name="email" type="email" value={v.email} onChange={on} className={field} autoComplete="email" /><Err k="email" /></label>
      <label className="font-sub text-sm">Date<input name="date" type="date" value={v.date} onChange={on} className={field} /><Err k="date" /></label>
      <label className="font-sub text-sm">Time<input name="time" type="time" min="07:00" max="21:00" value={v.time} onChange={on} className={field} /><Err k="time" /></label>
      <label className="font-sub text-sm sm:col-span-2">Guests<input name="guests" type="number" min={1} max={12} value={v.guests} onChange={on} className={field} /><Err k="guests" /></label>
      <label className="font-sub text-sm sm:col-span-2">Notes (optional)<textarea name="notes" rows={4} value={v.notes} onChange={on} className={field} /></label>
      <div className="sm:col-span-2 flex items-center gap-4">
        <button type="submit" className="btn">Request a table</button>
        {sent && <p role="status" className="font-sub text-sm">Your mail app has opened with the request. We confirm by phone or email.</p>}
      </div>
    </form>
  );
}
