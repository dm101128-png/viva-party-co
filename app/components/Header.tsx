"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { business, nav, rentalCategories } from "../site-config";
import { TrackedLink } from "./TrackedLink";
import { usePartySelection } from "./PartySelection";

export function Header({ minimal = false }: { minimal?: boolean }) {
  const [open, setOpen] = useState(false);
  const { selectedCategory, selectCategory } = usePartySelection();
  return <header className="header"><div className="shell header-inner">
    <Link className="brand" href="/" aria-label="Viva Party Co. home"><Image className="brand-logo" src="/viva-logo.png" alt="Viva’s original black V logo with green, yellow and coral confetti" width={92} height={92} unoptimized priority /><span className="brand-name">Viva <small>Party Co.</small></span></Link>
    {!minimal && <><nav className="desktop-nav" aria-label="Primary">{nav.slice(1).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav>
    <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? "Close" : "Menu"}</button></>}
    <TrackedLink className="button button-dark header-call" href={`tel:${business.phoneHref}`} event="phone_call_click">Call {business.phoneDisplay}</TrackedLink>
  </div>{open && !minimal && <nav className="mobile-nav" aria-label="Mobile">{nav.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}</nav>}
  {!minimal && <nav className="category-nav" aria-label="Rental categories"><div className="shell">{rentalCategories.map((category) => <Link key={category.id} href="/#rentals" aria-current={selectedCategory === category.id ? "true" : undefined} onClick={() => { selectCategory(category.id); setOpen(false); }}>{category.name}</Link>)}<Link href="/#packages">Packages</Link><Link href="/#gallery">Gallery</Link></div></nav>}
  </header>;
}
