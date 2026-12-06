import { business } from "../site-config";
import { TrackedLink } from "./TrackedLink";
import Image from "next/image";

const confetti = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 37 + 3) % 98}%`, top: `${(i * 23 + 5) % 92}%`,
  transform: `rotate(${i * 47}deg)`, backgroundColor: ["#fb7063", "#ffbe0b", "#388c20", "#103e19"][i % 4],
}));

export function Hero({ ad = false }: { ad?: boolean }) {
  return <section className={`hero ${ad ? "ad-hero" : "party-hero"}`}>
    <div className="party-confetti" aria-hidden="true">{confetti.map((style, i) => <span key={i} style={style} />)}</div>
    <div className="shell hero-grid">
      <div className="hero-copy">
        <p className="eyebrow">{ad ? "DFW frozen drink machine specialists" : "Good times start with Viva · Dallas–Fort Worth"}</p>
        <h1>{ad ? "Margarita & Frozen Drink Machine Rentals in DFW" : <>Make Your Next Party<br />a <em>Viva Party.</em></>}</h1>
        <p className="hero-lead">{ad ? "A frozen-drink centerpiece made for celebrations across Dallas–Fort Worth." : "You bring the people. We bring the party."}</p>
        <p className="hero-note">{ad ? "Easy delivery. Simple setup. Frozen drinks your guests will remember." : "Bounce houses, party games, tables, chairs and frozen drinks. Explore your options, then let’s plan the details together."}</p>
        <div className="hero-actions">
          <TrackedLink className="button button-green" href={ad ? "#availability" : "#rentals"} event={ad ? "availability_form_start" : "rental_categories_view"}>{ad ? "Check Availability" : "Explore Our Rentals"}</TrackedLink>
          <TrackedLink className="button button-outline" href={ad ? `tel:${business.phoneHref}` : "#packages"} event={ad ? "phone_call_click" : "party_packages_view"}>{ad ? "Let’s talk party" : "Party Packages"}</TrackedLink>
        </div>
        <div className="trust-row"><span>✦ Made for your celebration</span><span>✦ Serving DFW</span></div>
      </div>
      {ad ? <div className="hero-visual machine-photo"><Image src="/frozen-drink-machine.jpg" unoptimized alt="Commercial frozen drink machine with a red frozen beverage" fill priority sizes="(max-width: 980px) 90vw, 42vw" /><div className="machine-caption"><span>Viva’s frozen drink machine</span><strong>Ready to bring the fiesta</strong></div></div>
        : <figure className="rental-hero-photo"><div><Image src="/rental-park.svg" alt="Real blue, orange and purple inflatable park with slides and obstacle courses" fill priority unoptimized sizes="(max-width: 720px) 100vw, 50vw" /><span className="photo-sticker">Big fun.<br />Good company.</span></div><figcaption>Real equipment inspiration. Viva confirms available models personally.</figcaption></figure>}
    </div>
  </section>;
}
