import { business } from "../site-config";
import { TrackedLink } from "./TrackedLink";
import { PartyArt } from "./PartyArt";
import Image from "next/image";

const confetti = Array.from({ length: 24 }, (_, i) => ({
  left: `${(i * 37 + 3) % 98}%`, top: `${(i * 23 + 5) % 92}%`,
  transform: `rotate(${i * 47}deg)`, backgroundColor: ["#f26c54", "#f7c845", "#3d952d", "#a692d3"][i % 4],
}));

export function Hero({ ad = false }: { ad?: boolean }) {
  return <section className={`hero ${ad ? "ad-hero" : "party-hero"}`}>
    <div className="party-confetti" aria-hidden="true">{confetti.map((style, i) => <span key={i} style={style} />)}</div>
    <div className="shell hero-grid">
      <div className="hero-copy">
        <p className="eyebrow">{ad ? "DFW frozen drink machine specialists" : "Good times start with Viva · Dallas–Fort Worth"}</p>
        <h1>{ad ? "Margarita & Frozen Drink Machine Rentals in DFW" : <>Make Your Next Party<br />a <em>Viva Party.</em></>}</h1>
        <p className="hero-lead">{ad ? "A frozen-drink centerpiece made for celebrations across Dallas–Fort Worth." : "You bring the people. We bring the party."}</p>
        <p className="hero-note">{ad ? "Easy delivery. Simple setup. Frozen drinks your guests will remember." : "Tables, chairs, frozen drinks and a whole lot of celebration. Let’s put your perfect party together."}</p>
        <div className="hero-actions">
          <TrackedLink className="button button-green" href={ad ? "#availability" : "#packages"} event={ad ? "availability_form_start" : "party_packages_view"}>{ad ? "Check Availability" : "Explore Party Packages"}</TrackedLink>
          <TrackedLink className="button button-outline" href={`tel:${business.phoneHref}`} event="phone_call_click">Let’s talk party</TrackedLink>
        </div>
        <div className="trust-row"><span>✦ Made for your celebration</span><span>✦ Serving DFW</span></div>
      </div>
      {ad ? <div className="hero-visual machine-photo"><Image src="/frozen-drink-machine.jpg" alt="Commercial frozen drink machine with a red frozen beverage" fill priority sizes="(max-width: 980px) 90vw, 42vw" /><div className="machine-caption"><span>Viva’s frozen drink machine</span><strong>Ready to bring the fiesta</strong></div></div>
        : <div className="party-scene"><div className="scene-label">A little confetti.<br /><em>A lot of happy.</em></div><PartyArt kind="scene" /><div className="scene-caption"><span>Pull up a chair.</span><strong>There’s always room to celebrate.</strong></div></div>}
    </div>
  </section>;
}
