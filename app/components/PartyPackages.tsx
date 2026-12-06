"use client";

import { partyPackages } from "../site-config";
import Image from "next/image";
import { usePartySelection } from "./PartySelection";
import { track } from "./TrackedLink";

export function PartyPackages() {
  const { selectedPackage, selectPackage } = usePartySelection();
  const selected = partyPackages.find((item) => item.id === selectedPackage);

  return <section className="section packages-section" id="packages" aria-labelledby="packages-heading">
    <div className="shell">
      <div className="section-heading package-heading"><div><p className="eyebrow">A little planning. A lot of party.</p><h2 id="packages-heading">Pick your party<br /><em>starting point.</em></h2></div><p>From a place for everyone to sit to something fun to sip. Choose what you have in mind, and we’ll work out the details together.</p></div>
      <div className="package-grid">
        {partyPackages.map((item) => <article key={item.id} className={`package-card package-${item.art}${selectedPackage === item.id ? " is-selected" : ""}`}>
          <div className="package-visual package-photograph"><Image src={item.art === "seating" ? "/rental-tables.svg" : item.art === "drinks" ? "/frozen-drink-machine.jpg" : "/rental-park.svg"} alt={item.art === "seating" ? "Example outdoor table and chair setup beneath a white canopy" : item.art === "drinks" ? "Viva frozen drink machine" : "Example inflatable slides and obstacle course"} fill unoptimized sizes="(max-width: 720px) 100vw, 33vw" /><span className="package-kicker">{item.tagline}</span></div>
          <div className="package-body"><h3>{item.name}</h3><p>{item.description}</p><ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul><p className="package-price">Let’s build your quote</p>
            <button className="button package-select" type="button" aria-pressed={selectedPackage === item.id} aria-label={`Choose ${item.name}`} onClick={() => { selectPackage(item.id); track("party_package_select"); }}>{selectedPackage === item.id ? "✓ Package selected" : "Choose this package"}</button>
          </div>
        </article>)}
      </div>
      <div className="package-next"><div aria-live="polite" aria-atomic="true"><strong>{selected ? `Your starting point: ${selected.name}` : "Your party, your way."}</strong><p>{selected ? "Next, tell us your date and what you need." : "Choose a package above, or tell us what you’re planning."}</p></div><a className="button button-dark" href="#availability">{selected ? "Request this package" : "Request a quote"}</a></div>
      <p className="package-fine-print">Example photos show possible setups. Package contents, quantities, pricing and availability are confirmed with Viva. Choosing a package does not reserve equipment.</p>
    </div>
  </section>;
}
