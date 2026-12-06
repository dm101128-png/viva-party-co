"use client";

import Image from "next/image";
import { customerReviews, rentalCategories } from "../site-config";
import { usePartySelection } from "./PartySelection";

export function RentalCategories() {
  const { selectedCategory, selectCategory } = usePartySelection();
  const selected = rentalCategories.find((item) => item.id === selectedCategory);
  return <section className="section rentals-section" id="rentals" aria-labelledby="rentals-title"><div className="shell">
    <div className="section-heading"><div><p className="eyebrow">Find your kind of fun</p><h2 id="rentals-title">Our rentals.</h2></div><p>Start with a category. Tell us your date and ideas, and we’ll personally confirm the equipment, options and pricing.</p></div>
    <div className="rental-feature-grid">
      {([
        ["bounce-houses", "/rental-bounce.svg", "Kids playing inside a real yellow inflatable bounce house", "A little bounce. A lot of smiles.", "Bounce Houses"],
        ["obstacle-courses", "/rental-park.svg", "Real inflatable slides and obstacle course", "Bring on the big fun.", "Slides & Obstacle Courses"],
        ["tables-chairs", "/rental-tables.svg", "Tables and chairs arranged beneath a white event canopy", "Room for your favorite people.", "Tables, Chairs & Tents"],
      ] as const).map(([id, src, alt, title, label]) => <button key={id} className="rental-feature" type="button" onClick={() => selectCategory(id)} aria-pressed={selectedCategory === id}><div><Image src={src} alt={alt} fill unoptimized sizes="(max-width: 680px) 100vw, 33vw" /></div><span>{label}</span><strong>{title}</strong></button>)}
    </div>
    <p className="photo-note">Example rental photos for inspiration. Available items and models are confirmed with Viva.</p>
    <h3 className="category-list-title">Explore every category</h3>
    <div className="rental-category-grid">{rentalCategories.map((item) => <button type="button" key={item.id} aria-pressed={item.id === selectedCategory} onClick={() => selectCategory(item.id)}><span>{item.name}</span><span className="category-choice" aria-hidden="true">{item.id === selectedCategory ? "✓" : "+"}</span></button>)}</div>
    <div className="rental-selection"><div aria-live="polite" aria-atomic="true"><p className="eyebrow">{selected ? "Let’s plan it" : "Have something in mind?"}</p><h3>{selected?.name || "Your party starts here."}</h3><p>{selected?.description || "Select a category above or tell us about your celebration. We’ll help you put the pieces together."}</p></div><a className="button button-dark" href="#availability">{selected ? "Ask about this rental" : "Ask Viva"}</a></div>
  </div></section>;
}

export function Commitment() {
  return <section className="section commitment-section" id="commitment"><div className="shell"><div className="section-heading"><div><p className="eyebrow">Good people. Good parties.</p><h2>Our commitment.</h2></div><p>Party planning should feel exciting. We’re building Viva around clear answers, thoughtful planning and a personal touch.</p></div><div className="commitment-grid">
    <article><h3>Know what you’re getting.</h3><p>We’ll confirm the specific equipment, quantities and quote with you before your rental is booked.</p></article>
    <article><h3>A plan for your space.</h3><p>Tell us about your venue. We’ll discuss setup needs, access, delivery and pickup as part of your quote.</p></article>
    <article><h3>A real person to help.</h3><p>Questions, special requests or a party idea? Talk directly with Viva and work out the details together.</p></article>
  </div></div></section>;
}

export function CustomerReviews() {
  return <section className="section reviews-section" id="reviews"><div className="shell"><p className="eyebrow">The good times, in your words</p><h2>What our customers<br />are saying.</h2>{customerReviews.length > 0 ? <div className="review-grid">{customerReviews.map((review) => <blockquote key={`${review.name}-${review.quote}`}><p>“{review.quote}”</p><footer>{review.name}{review.event && <span> · {review.event}</span>}</footer></blockquote>)}</div> : <div className="reviews-coming"><p>Our story is just getting started.</p><span>Real customer stories will appear here as Viva begins celebrating with you.</span></div>}</div></section>;
}
