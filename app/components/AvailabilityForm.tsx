"use client";

import { FormEvent, useState } from "react";
import { business } from "../site-config";
import { track, TrackedLink } from "./TrackedLink";

export function AvailabilityForm() {
  const [started, setStarted] = useState(false);
  const [status, setStatus] = useState<"idle" | "fallback">("idle");
  function start() { if (!started) { setStarted(true); track("availability_form_start"); } }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (data.get("company")) return;
    setStatus("fallback");
  }
  return <section className="availability section" id="availability"><div className="shell availability-grid"><div><p className="eyebrow">Let’s make it happen</p><h2>Check Your Date</h2><p>Tell us a little about your party. We’ll confirm availability and next steps personally.</p><div className="direct-card"><strong>Need an answer quickly?</strong><TrackedLink href={`tel:${business.phoneHref}`} event="phone_call_click">Call {business.phoneDisplay}</TrackedLink><TrackedLink href={`sms:${business.phoneHref}`} event="text_message_click">Send us a text</TrackedLink></div></div>
    <form onSubmit={submit} onFocus={start} className="lead-form"><div className="form-row"><label>Full Name<input name="name" autoComplete="name" required /></label><label>Phone Number<input name="phone" type="tel" autoComplete="tel" required /></label></div><div className="form-row"><label>Email<input name="email" type="email" autoComplete="email" required /></label><label>Event Date<input name="date" type="date" required /></label></div><div className="form-row"><label>Event Start Time<input name="time" type="time" /></label><label>Event City<input name="city" autoComplete="address-level2" required /></label></div><div className="form-row"><label>ZIP Code<input name="zip" inputMode="numeric" pattern="[0-9]{5}" autoComplete="postal-code" required /></label><label>Approx. Guests<input name="guests" type="number" min="1" /></label></div><div className="form-row"><label>Event Type<select name="eventType" required defaultValue=""><option value="" disabled>Select one</option><option>Birthday</option><option>Wedding</option><option>Graduation</option><option>Backyard party</option><option>Corporate event</option><option>Quinceañera</option><option>Other</option></select></label><label>Drink Use<select name="drinkUse" required defaultValue=""><option value="" disabled>Select one</option><option>Alcoholic</option><option>Non-alcoholic</option><option>Both / not sure</option></select></label></div><div className="form-row"><label>Desired Flavor / Drink<input name="flavor" placeholder="e.g. lime margarita or lemonade" /></label><label>Delivery & Setup?<select name="delivery" defaultValue=""><option value="" disabled>Select one</option><option>Yes</option><option>No</option><option>Not sure</option></select></label></div><label>Additional Notes<textarea name="notes" rows={4} placeholder="Venue, timing, questions or anything else we should know" /></label><label className="honeypot" aria-hidden="true">Company<input name="company" tabIndex={-1} autoComplete="off" /></label><button className="button button-green form-submit" type="submit">Check Availability →</button><p className="form-disclaimer">Submitting this form does not reserve your date. Viva will confirm availability personally.</p>
    {status === "fallback" && <div className="form-message" role="status"><strong>Your request is ready—but online delivery isn’t connected yet.</strong><p>Please call or text {business.phoneDisplay} so Viva can confirm your date. We haven’t marked this as a submitted lead.</p><TrackedLink className="button button-dark" href={`sms:${business.phoneHref}?&body=${encodeURIComponent("Hi Viva Party Co.! I’d like to check availability for my event.")}`} event="text_message_click">Text Viva now</TrackedLink></div>}</form>
  </div></section>;
}
