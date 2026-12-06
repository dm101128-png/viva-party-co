import { AvailabilityForm } from "./AvailabilityForm";
import { Footer } from "./Footer";
import { Gallery } from "./Gallery";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { StickyBar } from "./StickyBar";
import { business, drinks, events, faq } from "../site-config";
import { TrackedLink } from "./TrackedLink";
import { PartyPackages } from "./PartyPackages";
import { RentalCategories, Commitment, CustomerReviews } from "./RentalCategories";
import { PartySelectionProvider } from "./PartySelection";

const steps = [["01", "Pick Your Party", "Choose a package and tell us your date."], ["02", "Plan With Viva", "We confirm equipment, quantities and pricing."], ["03", "Delivery & Setup", "We coordinate your rentals when selected."], ["04", "Enjoy Your Party", "Bring your people together and celebrate."], ["05", "Pickup", "We retrieve the equipment as arranged."]];

export function SitePage({ ad = false }: { ad?: boolean }) {
  return <PartySelectionProvider><div className="preview-notice">Viva is getting ready to party! <span>Website preview · All rentals confirmed personally</span></div><Header minimal={ad} /><main><Hero ad={ad} />
    {!ad && <><RentalCategories /><PartyPackages /><Commitment /></>}
    <section className="marquee" aria-label="Popular celebrations"><div>{events.concat(events).map((event, i) => <span key={`${event}-${i}`}>✦ {event}</span>)}</div></section>
    <section className="section machine-section" id="machine"><div className="shell machine-grid"><div className="machine-copy"><p className="eyebrow">The life of the party</p><h2>Keep the drinks flowing.<br /><em>Keep the party going.</em></h2><p>Our commercial frozen drink machine turns beverages into the party centerpiece—from classic frozen favorites to family-friendly slush drinks.</p><p className="legal-note">Viva Party Co. rents equipment and does not provide alcohol.</p><TrackedLink className="button button-dark" href="#availability" event="availability_form_start">Check Your Date</TrackedLink></div><div className="drink-grid">{drinks.map((drink, i) => <div key={drink} className={`drink-card drink-${i + 1}`}><span>{["🍋‍🟩", "🍓", "🍍", "🍋", "🍉", "❄️"][i]}</span><strong>{drink}</strong></div>)}</div></div></section>
    <section className="section occasions"><div className="shell"><div className="section-heading"><div><p className="eyebrow">Your kind of celebration</p><h2>Bring the wow.<br />Whatever the occasion.</h2></div><TrackedLink className="button button-outline" href="#availability" event="availability_form_start">Check Your Date</TrackedLink></div><div className="occasion-grid">{events.map((event, i) => <article key={event}><span>{String(i + 1).padStart(2, "0")}</span><h3>{event}</h3><p>{["Milestones deserve a memorable pour.", "A premium touch for your best day.", "Cool drinks for a major accomplishment.", "Turn the backyard into the place to be.", "An easy crowd-pleaser for teams and clients.", "A festive centerpiece for a beautiful celebration.", "Something fun for every generation."][i]}</p></article>)}</div></div></section>
    <Gallery compact={ad} />
    <section className="section steps-section" id="how-it-works"><div className="shell"><div className="section-heading light"><div><p className="eyebrow">Seriously simple</p><h2>How the good times<br />get started.</h2></div><p>Five easy steps from checking your date to wrapping up a party worth remembering.</p></div><div className="steps">{steps.map(([n, title, copy]) => <article key={n}><span>{n}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
    <section className="section pricing" id="pricing"><div className="shell pricing-card"><div><p className="eyebrow">Simple, transparent planning</p><h2>{business.price ? `Starting at ${business.price}` : "A quote made for your party"}</h2><p>Tell us your package, date and quantities for a personal quote. Pricing and delivery are confirmed with Viva.</p></div><TrackedLink className="button button-green" href="#availability" event="pricing_view">Ask About Pricing</TrackedLink></div></section>
    <section className="section faq-section" id="faq"><div className="shell faq-grid"><div><p className="eyebrow">Good questions</p><h2>Good to know<br />before the good times.</h2><p>Still wondering about something?</p><TrackedLink className="text-link dark-link" href={`sms:${business.phoneHref}`} event="text_message_click">Text {business.phoneDisplay}</TrackedLink></div><div className="faq-list">{faq.map(([q, a]) => <details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></div></section>
    {!ad && <CustomerReviews />}
    <AvailabilityForm />
    <section className="final-cta"><div className="shell"><p className="eyebrow">Your date. Your people. Your party.</p><h2>Let’s make it a <em>Viva Party.</em></h2><div><TrackedLink className="button button-green" href="#availability" event="availability_form_start">Check Availability</TrackedLink><TrackedLink className="button button-cream" href={`tel:${business.phoneHref}`} event="phone_call_click">Call {business.phoneDisplay}</TrackedLink></div></div></section>
  </main><Footer /><StickyBar /></PartySelectionProvider>;
}
