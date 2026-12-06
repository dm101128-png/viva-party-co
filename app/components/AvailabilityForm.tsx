"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { business, partyPackages, rentalCategories, type PartyPackageId, type RentalCategoryId } from "../site-config";
import { usePartySelection } from "./PartySelection";
import { track, TrackedLink } from "./TrackedLink";

export function AvailabilityForm() {
  const { selectedPackage, selectPackage, selectedCategory, selectCategory } = usePartySelection();
  const [started, setStarted] = useState(false);
  const [message, setMessage] = useState("");
  const selectionKey = `${selectedPackage}:${selectedCategory}`;
  const [previousPackage, setPreviousPackage] = useState(selectionKey);
  // A package can change from the cards outside this form. Invalidate the old
  // prepared message immediately so it cannot be sent for the wrong package.
  if (previousPackage !== selectionKey) {
    setPreviousPackage(selectionKey);
    setMessage("");
  }
  const feedback = useRef<HTMLDivElement>(null);
  const chosen = partyPackages.find((item) => item.id === selectedPackage);
  const category = rentalCategories.find((item) => item.id === selectedCategory);
  const showDrinks = selectedPackage === "frozen-drinks" || (selectedPackage === "custom-party" && !selectedCategory);
  function start() { if (!started) { setStarted(true); track("availability_form_start"); } }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (data.get("company")) return;
    const details = [
      ["Name", data.get("name")], ["Phone", data.get("phone")], ["Email", data.get("email")],
      ["Package", chosen?.name], ["Rental category", category?.name], ["Event date", data.get("date")], ["Start time", data.get("time")],
      ["City", data.get("city")], ["ZIP", data.get("zip")], ["Guests", data.get("guests")],
      ["Event type", data.get("eventType")], ["Drink use", data.get("drinkUse")],
      ["Flavor", data.get("flavor")], ["Delivery & setup", data.get("delivery")], ["Notes / quantities", data.get("notes")],
    ].filter(([, value]) => value).map(([label, value]) => `${label}: ${value}`).join("\n");
    setMessage(`Hi Viva Party Co.! I'd like a party rental quote.\n\n${details}`);
    track("party_quote_prepared");
    setTimeout(() => feedback.current?.focus(), 0);
  }

  return <section className="availability section" id="availability"><div className="shell availability-grid">
    <div><p className="eyebrow">Let’s make it happen</p><h2>Your party.<br />Your way.</h2><p>Tell us your date and what you have in mind. Prepare your request here, then send it to Viva by text to confirm availability and pricing.</p>
      <div className="quote-package-summary"><span>Your starting point</span><strong>{category?.name || chosen?.name || "Let’s find your party package"}</strong><Link href="/#rentals">Explore the rentals</Link></div>
      <div className="direct-card"><strong>Prefer to talk it through?</strong><TrackedLink href={`tel:${business.phoneHref}`} event="phone_call_click">Call {business.phoneDisplay}</TrackedLink><TrackedLink href={`sms:${business.phoneHref}`} event="text_message_click">Send us a text</TrackedLink></div>
    </div>
    <form onSubmit={submit} onFocus={start} onChange={() => setMessage("")} className="lead-form">
      <label>Party package<select name="partyPackage" value={selectedPackage} required onChange={(e) => selectPackage(e.target.value as PartyPackageId)}><option value="" disabled>Choose a starting point</option>{partyPackages.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
      <label>Rental category<select name="rentalCategory" value={selectedCategory} onChange={(e) => selectCategory(e.target.value as RentalCategoryId | "")}><option value="">Several categories / help me choose</option>{rentalCategories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
      <div className="form-row"><label>Full Name<input name="name" autoComplete="name" required maxLength={120} /></label><label>Phone Number<input name="phone" type="tel" autoComplete="tel" required maxLength={30} /></label></div>
      <div className="form-row"><label>Email<input name="email" type="email" autoComplete="email" required /></label><label>Event Date<input name="date" type="date" required /></label></div>
      <div className="form-row"><label>Event Start Time<input name="time" type="time" /></label><label>Event City<input name="city" autoComplete="address-level2" required /></label></div>
      <div className="form-row"><label>ZIP Code<input name="zip" inputMode="numeric" pattern="[0-9]{5}" autoComplete="postal-code" required /></label><label>Approx. Guests<input name="guests" type="number" min="1" step="1" /></label></div>
      <div className="form-row"><label>Event Type<select name="eventType" required defaultValue=""><option value="" disabled>Select one</option><option>Birthday</option><option>Wedding</option><option>Graduation</option><option>Backyard party</option><option>Corporate event</option><option>Quinceañera</option><option>Other</option></select></label><label>Delivery & Setup?<select name="delivery" defaultValue=""><option value="" disabled>Select one</option><option>Yes</option><option>No</option><option>Not sure</option></select></label></div>
      {showDrinks && <div className="form-row"><label>Drink Use (optional)<select name="drinkUse" defaultValue=""><option value="">Select if needed</option><option>Alcoholic</option><option>Non-alcoholic</option><option>Both / not sure</option></select></label><label>Flavor / Drink (optional)<input name="flavor" placeholder="e.g. lime margarita or lemonade" /></label></div>}
      <label>Rental Quantities & Notes<textarea name="notes" rows={4} maxLength={1500} placeholder="Which rentals would you like? Add quantities, ages, available space and any questions." /></label>
      <label className="honeypot" aria-hidden="true">Company<input name="company" tabIndex={-1} autoComplete="off" /></label>
      <button className="button button-green form-submit" type="submit">Prepare My Quote Request</button>
      <p className="form-disclaimer">This form prepares a message; it does not send automatically. Send it by text below. Your rental is confirmed only after you hear from Viva.</p>
      {message && <div className="form-message quote-ready" role="status" tabIndex={-1} ref={feedback}><strong>Your request is ready to send.</strong><p>Review your details, then open your messaging app and send them to Viva. Nothing has been sent yet.</p><pre>{message}</pre><TrackedLink className="button button-dark" href={`sms:${business.phoneHref}?&body=${encodeURIComponent(message)}`} event="text_message_click">Send Request by Text</TrackedLink><p>On a computer without messaging? Call {business.phoneDisplay} or copy the details above.</p></div>}
    </form>
  </div></section>;
}
