import { business } from "../site-config";
import { TrackedLink } from "./TrackedLink";
import Image from "next/image";

export function Hero({ ad = false }: { ad?: boolean }) {
  return <section className={`hero ${ad ? "ad-hero" : ""}`}><div className="confetti" aria-hidden="true" /><div className="shell hero-grid">
    <div className="hero-copy"><p className="eyebrow">DFW frozen drink machine specialists</p><h1>{ad ? "Margarita & Frozen Drink Machine Rentals in DFW" : <>Make Your Next Party<br />a <em>Viva Party</em></>}</h1>
      <p className="hero-lead">{ad ? "A frozen-drink centerpiece made for celebrations across Dallas–Fort Worth." : "Frozen drink machine rentals across DFW."}</p>
      <p className="hero-note">Easy delivery. Simple setup. Frozen drinks your guests will remember.</p>
      <div className="hero-actions"><TrackedLink className="button button-green" href="#availability" event="availability_form_start">Check Availability <span>→</span></TrackedLink><TrackedLink className="button button-cream" href={`tel:${business.phoneHref}`} event="phone_call_click">Call {business.phoneDisplay}</TrackedLink><TrackedLink className="text-link" href={`sms:${business.phoneHref}`} event="text_message_click">Text us instead</TrackedLink></div>
      <div className="trust-row"><span>✓ DFW service area</span><span>✓ Alcohol-free options</span><span>✓ Delivery available</span></div>
    </div>
    <div className="hero-visual machine-photo" aria-label="Viva Party Co. frozen drink machine"><span className="burst burst-one" aria-hidden="true">✦</span><span className="burst burst-two" aria-hidden="true">●</span><span className="burst burst-three" aria-hidden="true">~</span><Image src="/frozen-drink-machine.jpg" alt="Commercial frozen drink machine with a red frozen beverage" fill priority sizes="(max-width: 980px) 90vw, 42vw" /><div className="machine-caption"><span>Viva’s frozen drink machine</span><strong>Ready to bring the fiesta</strong></div></div>
  </div></section>;
}
